# Election-day voting centres as points, one per district and location, for the map's points mode. Unlike
# seeds/cells.py, it needs no boundaries, so a centre nearest to none of its district still gets a point.
# GeoJSON features with properties {district, venues, precision}; venues sharing a location share a point.
# Usage: python3 -I seeds/points.py <results.sqlite> > evidence/static/points.geojson
import json, os, sqlite3, sys

locations = json.load(open(os.path.join(os.path.dirname(__file__), "venue_locations.json")))
points: dict[tuple, list] = {}
missing = []
for district, venue in sqlite3.connect(sys.argv[1]).execute("""
    select d.name, v.name from venues v join districts d on d.id = v.district_id
    where v.section = 'Ordinary votes' and not v.is_total order by d.name, v.name
"""):
    loc = locations.get(venue)
    if loc and loc["lat"] is not None:
        points.setdefault((district, loc["lng"], loc["lat"], loc["precision"]), []).append(venue)
    else:
        missing.append(f"{district}: {venue}")

features = [{"type": "Feature", "properties": {"district": d, "venues": venues, "precision": precision},
             "geometry": {"type": "Point", "coordinates": [lng, lat]}}
            for (d, lng, lat, precision), venues in points.items()]
print(f"{len(features)} points; not mapped: {len(missing)}", file=sys.stderr)
print("\n".join(missing), file=sys.stderr)
json.dump({"type": "FeatureCollection", "features": features}, sys.stdout, separators=(",", ":"))
