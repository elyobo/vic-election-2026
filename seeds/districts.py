# District boundaries, simplified as seeds/cells.py does (keep the two in step) so district edges coincide with the
# cells' outer edges. GeoJSON features with properties {district}, named as in seeds/candidates.json.
# Usage: uvx --with pyshp --with "shapely>=2.1" python -I seeds/districts.py <districts.shp> > evidence/static/districts.geojson
import json, os, sys
import shapefile, shapely
from shapely.geometry import mapping, shape

names = {n.upper(): n for n in json.load(open(os.path.join(os.path.dirname(__file__), "candidates.json")))}
records = list(shapefile.Reader(sys.argv[1]).iterShapeRecords())
boundaries = shapely.coverage_simplify([shape(sr.shape.__geo_interface__).buffer(0) for sr in records], 0.001)
features = []
for sr, boundary in zip(records, boundaries):
    district = sr.record["DISTRICT"]
    if district not in names:
        sys.exit(f"{district} isn't in candidates.json")
    features.append({"type": "Feature", "properties": {"district": names[district]},
                     "geometry": mapping(shapely.set_precision(boundary, 1e-5))})
assert len(features) == len(names), set(names) - {f["properties"]["district"].upper() for f in features}
json.dump({"type": "FeatureCollection", "features": features}, sys.stdout, separators=(",", ":"))
