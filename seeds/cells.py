# Voronoi cells for election-day voting centres: each district split into the areas closest to each of its centres,
# clipped to the district boundary. GeoJSON features with properties {district, venues, precision, point}; venues
# sharing a point share a cell, and precision and point ([lng, lat]) are from seeds/venue_locations.json.
# Inputs: the 2021 redivision districts shapefile (Electoral Boundaries Commission), the results DB for which centres
# report in which district, and seeds/venue_locations.json.
# Usage: uvx --with pyshp --with "shapely>=2.1" python -I seeds/cells.py <districts.shp> <results.sqlite> > evidence/static/cells.geojson
import json, math, os, sqlite3, sys
import shapefile, shapely
from shapely import affinity
from shapely.geometry import MultiPoint, Point, mapping, shape

locations = json.load(open(os.path.join(os.path.dirname(__file__), "venue_locations.json")))
points: dict[str, dict[tuple, list]] = {}
names = {}
precision = {}
missing = []
for district, venue in sqlite3.connect(sys.argv[2]).execute("""
    select d.name, v.name from venues v join districts d on d.id = v.district_id
    where v.section = 'Ordinary votes' and not v.is_total order by d.name, v.name
"""):
    names[district.upper()] = district
    loc = locations.get(venue)
    if loc and loc["lat"] is not None:
        points.setdefault(district.upper(), {}).setdefault((loc["lng"], loc["lat"]), []).append(venue)
        precision[(loc["lng"], loc["lat"])] = loc["precision"]
    else:
        missing.append(f"{district}: {venue}")

features = []
records = list(shapefile.Reader(sys.argv[1]).iterShapeRecords())
# Simplified together, so neighbouring districts keep identical shared edges (no gaps or overlaps). Keep in step with
# seeds/districts.py, whose district outlines should match these cells.
boundaries = shapely.coverage_simplify([shape(sr.shape.__geo_interface__).buffer(0) for sr in records], 0.001)
for sr, boundary in zip(records, boundaries):
    district = sr.record["DISTRICT"]
    if district not in names:
        sys.exit(f"{district} isn't in the results")
    # Voronoi in degrees would stretch east-west; scale longitude to ground distance first.
    k = math.cos(math.radians(boundary.centroid.y))
    squash = lambda g: affinity.scale(g, xfact=k, origin=(0, 0))
    unsquash = lambda g: affinity.scale(g, xfact=1 / k, origin=(0, 0))
    # A centre outside the district (just over a border) gets the part of the district nearest it, if any is.
    pts = points.get(district, {})
    if not pts:
        continue
    if len(pts) == 1:
        cells = [boundary]
    else:
        cells = [unsquash(c) for c in shapely.voronoi_polygons(
            MultiPoint([squash(Point(p)) for p in pts]), extend_to=squash(boundary), ordered=True).geoms]
    clipped = [cell.intersection(boundary) for cell in cells]
    assert abs(sum(c.area for c in clipped) - boundary.area) < 1e-6 * boundary.area, f"{district}: cells don't tile the district"
    for (p, venues), cell in zip(pts.items(), clipped):
        if cell.is_empty:
            missing += [f"{names[district]}: {v} (nearest to none of the district)" for v in venues]
            continue
        geom = shapely.set_precision(cell, 1e-5)
        features.append({"type": "Feature", "properties": {"district": names[district], "venues": venues, "precision": precision[p], "point": list(p)},
                         "geometry": mapping(geom)})

print(f"{len(features)} cells; not mapped: {len(missing)}", file=sys.stderr)
print("\n".join(missing), file=sys.stderr)
json.dump({"type": "FeatureCollection", "features": features}, sys.stdout, separators=(",", ":"))
