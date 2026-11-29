# Geocodes VEC voting centres: {voting location name: {venue, address, lat, lng, precision}}.
# precision, in the order tried: "manual" (MANUAL, for venues that matter and nothing below found exactly), "address"
# (G-NAF address point), "corner" (midpoint of the closest addresses on the two streets), "vec2022" (the VEC's 2022
# point for the same venue name in the same suburb), "osm" (OpenStreetMap's Nominatim, by venue name then address,
# ODbL), "street" (G-NAF street point), or "locality" (G-NAF locality point).
# Inputs: the VEC "voting locations" spreadsheet (election downloads page), the directory holding the
# VIC_*_psv.psv files from the G-NAF release (data.gov.au, "Standard" folder), and the VEC's 2022 "Voting centre
# locations" spreadsheet (download-boundary-maps page).
# Usage: uvx --with openpyxl --with duckdb python -I seeds/venue_locations.py <venues.xlsx> <gnaf dir> <2022 locations.xlsx> > seeds/venue_locations.json
import json, math, re, sys, time, urllib.parse, urllib.request
import duckdb, openpyxl

TYPES = {"ST": "STREET", "RD": "ROAD", "AVE": "AVENUE", "AV": "AVENUE", "DR": "DRIVE", "HWY": "HIGHWAY",
         "PDE": "PARADE", "CRES": "CRESCENT", "CT": "COURT", "PL": "PLACE", "BLVD": "BOULEVARD", "TCE": "TERRACE",
         "GR": "GROVE", "LN": "LANE", "CL": "CLOSE", "CCT": "CIRCUIT", "SREET": "STREET"}
# Venue name (without "(EVC)") → (lat, lng), looked up by hand.
MANUAL = {"Rosebud Sea Scout Hall": (-38.3563035, 144.8976776)}
SUFFIXES = {"NORTH": "N", "SOUTH": "S", "EAST": "E", "WEST": "W"}
STREET_TYPES = r" (STREET|ROAD|AVENUE|DRIVE|WAY|CRESCENT|PARADE|HIGHWAY|COURT|PLACE|LANE|GROVE|CLOSE|TERRACE|BOULEVARD|PROMENADE|CIRCUIT)( [NSEW])?$"


def norm(street: str, suburb: str = "") -> str:
    """Street in G-NAF's form: upper case, no apostrophes, full type, abbreviated suffix, MOUNT as MT (G-NAF has both)."""
    s = re.sub(r"[^A-Z0-9 -]", " ", re.sub(r"\(.*?\)", "", street).upper().replace("'", ""))
    if suburb:
        s = s.removesuffix(" " + suburb)
    words = s.split()
    if words and words[-1] in SUFFIXES:
        words[-1] = SUFFIXES[words[-1]]
    for i, w in enumerate(words):
        words[i] = TYPES.get(w, w) if i == len(words) - 1 or words[-1] in SUFFIXES.values() and i == len(words) - 2 else w
    return re.sub(r"\bMOUNT\b", "MT", " ".join(words))


def parse(line: str | None, suburb: str):
    line = re.sub(r"\s+", " ", re.sub(r"\(.*?\)", "", line or "")).strip()
    if m := re.fullmatch(r"Corner (?:of )?(.+?) and (.+)", line, re.I):
        return "corner", [norm(m[1]), norm(m[2], suburb)], None
    if m := re.fullmatch(r"(?:\w+ \w+/)?(\d+)[A-Z]?(?:-(\d+)[A-Z]?)? (.+)", line, re.I):
        return "address", [norm(m[3], suburb)], (int(m[1]), int(m[2] or m[1]))
    if m := re.fullmatch(r"(?:.* on )?(.+)", line):
        if re.search(STREET_TYPES, norm(m[1], suburb)):
            return "street", [norm(m[1], suburb)], None
    return None


wb = openpyxl.load_workbook(sys.argv[1], read_only=True)
venues = {}
for sheet in ("VCs", "EVCs"):
    for r in wb[sheet].iter_rows(min_row=2, values_only=True):
        if r[1]:
            name = re.sub(r"\s*\([A-Z]*VC\)$", "", r[1]).strip()
            venues[name] = {"venue": r[2], "line1": r[4], "line2": r[5], "suburb": (r[6] or "").strip().upper(), "postcode": str(r[7] or "")}

def venue_key(venue: str) -> str:
    return re.sub(r"[^A-Z0-9]", "", re.sub(r"\(EVC\)", "", venue or "", flags=re.I).upper())


# (venue, suburb) → points; only pairs with one point are used.
points_2022: dict[tuple, set] = {}
rows = openpyxl.load_workbook(sys.argv[3], read_only=True)["VC Locations"].iter_rows(values_only=True)
header = next(rows)
for r in (dict(zip(header, r)) for r in rows):
    if r["Lat"] is not None:
        for suburb in {(r["PhysicalSuburb"] or "").strip().upper(), (r["AdvertisedSuburb"] or "").strip().upper()}:
            points_2022.setdefault((venue_key(r["VenueName"]), suburb), set()).add((round(r["Lat"], 6), round(r["Long"], 6)))

wanted = set()
for v in venues.values():
    access = re.fullmatch(r"\((?:access|entry) via (.+?)\)", (v["line2"] or "").strip(), re.I)
    v["parsed"] = [p for p in (parse(v["line1"], v["suburb"]), parse(v["line2"], v["suburb"]), access and parse(access[1], v["suburb"])) if p]
    for p in v["parsed"]:
        wanted.update(p[1])

d = sys.argv[2]
db = duckdb.connect()
for t in ("ADDRESS_DETAIL", "ADDRESS_DEFAULT_GEOCODE", "STREET_LOCALITY", "STREET_LOCALITY_POINT", "LOCALITY", "LOCALITY_POINT"):
    db.execute(f"create view {t} as select * from read_csv('{d}/VIC_{t}_psv.psv', delim='|', header=true, all_varchar=true)")
db.execute("create table wanted(street varchar)")
db.executemany("insert into wanted values (?)", [[w] for w in wanted])
db.execute("create macro norm(s) as regexp_replace(replace(s, '''', ''), '\\bMOUNT\\b', 'MT', 'g')")
streets = db.execute("""
    select * from (
        select s.street_locality_pid,
               norm(concat_ws(' ', s.street_name, s.street_type_code, s.street_suffix_code)) as street, norm(s.street_name) as name,
               l.locality_name, p.latitude::double, p.longitude::double
        from STREET_LOCALITY s join LOCALITY l using (locality_pid) left join STREET_LOCALITY_POINT p using (street_locality_pid)
        where s.date_retired is null
    ) where street in (select street from wanted) or name in (select street from wanted)
    order by street_locality_pid
""").fetchall()
db.execute("create table sl(pid varchar)")
db.executemany("insert into sl values (?)", [[s[0]] for s in streets])
addresses = db.execute("""
    select a.street_locality_pid, a.postcode, a.number_first::int, coalesce(a.number_last, a.number_first)::int, a.flat_number is null,
           g.latitude::double, g.longitude::double
    from ADDRESS_DETAIL a join ADDRESS_DEFAULT_GEOCODE g using (address_detail_pid)
    where a.date_retired is null and g.date_retired is null and a.number_first is not null
      and a.street_locality_pid in (select pid from sl)
    order by a.address_detail_pid
""").fetchall()

# Only names that are unique in Victoria (there are two Hillsides, Newtowns, ...).
localities = {name: (float(lat), float(lng)) for name, lat, lng in db.execute("""
    select l.locality_name, any_value(p.latitude), any_value(p.longitude) from LOCALITY l join LOCALITY_POINT p using (locality_pid)
    where l.date_retired is null group by l.locality_name having count(*) = 1
""").fetchall()}
by_street: dict[str, list] = {}
by_name: dict[str, list] = {}
for pid, street, name, locality, lat, lng in streets:
    s = {"pid": pid, "locality": locality, "point": (lat, lng) if lat else None}
    by_street.setdefault(street, []).append(s)
    by_name.setdefault(name, []).append(s)
by_pid: dict[str, list] = {}
for pid, postcode, first, last, base, lat, lng in addresses:
    by_pid.setdefault(pid, []).append((postcode, first, last, base, lat, lng))


def candidates(street: str, v) -> list:
    """Street localities for a street name: in the venue's suburb and postcode, else its suburb, else its postcode."""
    sls = by_street.get(street) or ([] if re.search(STREET_TYPES, street) else by_name.get(street, []))
    sls = [s for s in sls if s["point"] or s["pid"] in by_pid]
    in_postcode = [s for s in sls if any(a[0] == v["postcode"] for a in by_pid.get(s["pid"], []))]
    in_suburb = [s for s in sls if s["locality"] == v["suburb"]]
    return [s for s in in_suburb if s in in_postcode] or in_suburb or in_postcode


def address_point(sls, lo: int, hi: int):
    pts = [a for s in sls for a in by_pid.get(s["pid"], [])]
    for test in (lambda a: a[1] == lo, lambda a: a[1] <= lo <= a[2] or a[1] <= hi <= a[2], lambda a: lo <= a[1] <= hi):
        hits = sorted((a for a in pts if test(a)), key=lambda a: not a[3])
        if hits:
            return hits[0][4], hits[0][5]
    return None


def street_point(sls):
    """G-NAF's street point, else the mean of the street's address points."""
    if pts := [s["point"] for s in sls if s["point"]]:
        return pts[0]
    if pts := [(a[4], a[5]) for s in sls for a in by_pid.get(s["pid"], [])]:
        return sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts)
    return None


def nominatim(v):
    venue = v["venue"].strip()
    # The last query catches suburbs OSM doesn't know (Mildura South); a generic venue name could land elsewhere.
    for q in (f"{venue}, {v['suburb']} VIC", f"{v['line1']}, {v['suburb']} VIC {v['postcode']}", f"{venue}, VIC"):
        time.sleep(1.1)  # Nominatim's usage policy: at most one request a second
        url = "https://nominatim.openstreetmap.org/search?" + urllib.parse.urlencode({"q": q, "format": "jsonv2", "limit": 1, "countrycodes": "au"})
        hits = json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "vec-results-geocoder"})))
        # A road alone says nothing about where on it the venue is.
        if hits and hits[0]["category"] != "highway":
            return float(hits[0]["lat"]), float(hits[0]["lon"])
    return None


def km(a, b) -> float:
    return math.hypot(a[0] - b[0], (a[1] - b[1]) * math.cos(math.radians(a[0]))) * 111.2


def corner(sls_a, sls_b):
    pa = [(a[4], a[5]) for s in sls_a for a in by_pid.get(s["pid"], [])]
    pb = [(a[4], a[5]) for s in sls_b for a in by_pid.get(s["pid"], [])]
    if not pa or not pb:
        return None
    a, b = min(((a, b) for a in pa for b in pb), key=lambda ab: km(*ab))
    # Streets that don't meet would give a misleading midpoint.
    return ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) if km(a, b) < 0.3 else None


out = {}
unmatched = []
for name, v in sorted(venues.items()):
    point = precision = street = None
    if manual := MANUAL.get(re.sub(r"\s*\(EVC\)$", "", v["venue"].strip())):
        point, precision = manual, "manual"
    for kind, streets_, numbers in [] if point else v["parsed"]:
        sls = [candidates(s, v) for s in streets_]
        if kind == "address" and (point := address_point(sls[0], *numbers)):
            precision = "address"
        elif kind == "corner" and (point := corner(*sls)):
            precision = "corner"
        if point:
            break
        street = street or street_point(sls[0])
    if not point and len(old := points_2022.get((venue_key(v["venue"]), v["suburb"]), ())) == 1:
        point, precision = next(iter(old)), "vec2022"
    if not point:
        # A long road's street point can be far from the venue, so OSM's venue goes first, if it's plausibly close.
        near = street or localities.get(v["suburb"])
        if (osm := nominatim(v)) and (not near or km(osm, near) < 10):
            point, precision = osm, "osm"
        elif street:
            point, precision = street, "street"
        elif near:
            point, precision = near, "locality"
    if not point:
        unmatched.append(f"{name}: {v['line1']} / {v['line2']}, {v['suburb']} {v['postcode']}")
    address = ", ".join(x for x in (v["line1"], v["line2"], v["suburb"].title(), v["postcode"]) if x)
    out[name] = {"venue": v["venue"], "address": address,
                 "lat": round(point[0], 6) if point else None, "lng": round(point[1], 6) if point else None,
                 "precision": precision}

counts = {}
for o in out.values():
    counts[o["precision"]] = counts.get(o["precision"], 0) + 1
print(counts, file=sys.stderr)
print("\n".join(unmatched), file=sys.stderr)
json.dump(out, sys.stdout, indent=1, ensure_ascii=False)
