# 2022 first preferences for the 2026 election-day centres and declaration vote types that match a 2022 one, and for
# each district (same boundaries both years), for swings.
# Election-day centres match a 2022 centre of the same district in the same building within NEAR km (the VEC renames
# booths that move: 2026 Richmond East is 2022 Richmond's church), else with the same name within NAMED km, else the
# nearest within NEAR km; each tier closest pairs first, and each 2022 centre matches at most one 2026 centre (2026
# points and buildings from seeds/venue_locations.json, 2022 ones from the VEC). Candidates match by registered party, or independents by name.
# Inputs: the VEC's 2022 "spreadsheet of all district results" (2022 state election results page), its 2022 "Voting
# centre locations" (download-boundary-maps page), and the results DB for which centres report in which district.
# Usage: uvx --with openpyxl python -I seeds/results_2022.py <results.xlsx> <locations.xlsx> <results.sqlite> > seeds/results_2022.json
import json, math, os, re, sqlite3, sys
import openpyxl

NEAR, NAMED = 0.3, 1.0
# 2022 ballot label → 2026 registered party, where they differ.
PARTIES = {
    "The Greens": "Australian Greens Victoria",
    "Liberal": "Liberal Party of Australia - Victorian Division",
    "The Nationals": "National Party of Australia - Victoria",
    "Labour DLP": "Democratic Labour Party (DLP)",
    "Libertarian": "Libertarian Party (formerly Liberal Democrats)",
    "Shooters, Fishers & Farmers Vic": "Shooters, Fishers and Farmers Party Victoria",
    "Pauline Hanson's One Nation": "One Nation Victoria",
}
# 2022 ballot labels of parties not standing in 2026.
DROPPED = {"Angry Victorians Party", "Companions and Pets Party", "Derryn Hinch's Justice Party", "Fiona Patten's Reason Party", "Freedom Party",
           "Health Australia Party", "Transport Matters"}
# 2022 declaration "polling place" → 2026 venue name.
DECLARATION = {"Absent": "Absent votes", "Postal Vote": "Postal votes", "Provisional": "Provisional votes",
               "Marked As Voted": "Marked as voted votes"}


def sheet(ws):
    rows = ws.iter_rows(values_only=True)
    header = next(rows)
    return [dict(zip(header, r)) for r in rows]


here = os.path.dirname(__file__)
nominations = json.load(open(os.path.join(here, "candidates.json")))
rpps = {p for d in nominations.values() for p in d.values() if p}
assert set(PARTIES.values()) <= rpps, set(PARTIES.values()) - rpps
locations = json.load(open(os.path.join(here, "venue_locations.json")))
# district → [(surname, first given name, ballot name)], from 2026 ballot names like "DE FRANCESCO, Nat".
independents = {d: [(n.split(",")[0].lower(), n.split(",")[1].split()[0].lower(), n) for n, p in cands.items() if not p]
                for d, cands in nominations.items()}

rows = [r for r in sheet(openpyxl.load_workbook(sys.argv[1], read_only=True).worksheets[0]) if r["Electorate"]]
labels = {r["Party name"] for r in rows} - {"Independent", "Informal Votes", "Total Votes"}
assert {r["Count phase"] for r in rows} == {"Recheck"}, {r["Count phase"] for r in rows}
assert set(PARTIES) <= labels, set(PARTIES) - labels
assert labels - set(PARTIES) - DROPPED <= rpps, labels - set(PARTIES) - DROPPED - rpps
assert not DROPPED & rpps, DROPPED & rpps

results: dict[tuple, dict] = {}  # (district, 2022 venue) → {"kind", "Total Votes", "Informal Votes", "votes": {(rpp, candidate): n}}
totals: dict[str, dict] = {}  # district → the same over every vote type, early votes included
for row in rows:
    district, venue, name, party, kind, n = (row[k] for k in ("Electorate", "Polling place", "Candidate name", "Party name", "Vote type new", "Votes"))
    if party in DROPPED:
        continue
    if party in ("Total Votes", "Informal Votes"):
        key = party
    elif party == "Independent":
        # 2022 names are "Nat De Francesco"; middle names vary between elections.
        first = name.lower().split()[0]
        match = next((n26 for surname, given, n26 in independents.get(district, [])
                      if first == given and name.lower().endswith(" " + surname)), None)
        if not match:
            continue
        key = (None, match)
    else:
        key = (PARTIES.get(party, party), None)
    targets = [totals.setdefault(district, {"votes": {}})]
    if kind != "Early Votes":
        targets.append(results.setdefault((district, venue), {"kind": kind, "votes": {}}))
    for r in targets:
        bucket = r if party in ("Total Votes", "Informal Votes") else r["votes"]
        bucket[key] = bucket.get(key, 0) + n

points_2022 = {r["VotingLocationName"]: ((r["Lat"], r["Long"]), r["VenueName"])
               for r in sheet(openpyxl.load_workbook(sys.argv[2], read_only=True)["VC Locations"]) if r["Lat"] is not None}
election_day: dict[str, dict] = {}  # district → {2022 venue: (point, building)}
for (district, venue), r in results.items():
    if r["kind"] == "Ordinary":
        election_day.setdefault(district, {})[venue] = points_2022[venue]


def km(a, b) -> float:
    return math.hypot(a[0] - b[0], (a[1] - b[1]) * math.cos(math.radians(a[0]))) * 111.2


def building_words(building: str) -> set:
    """Words of a building name, minus a parenthesised or " - " suffix, and with a final "s" dropped, for "St Gregory's"
    against "St Gregory"."""
    core = re.sub(r"\(.*?\)| - .*", "", (building or "").lower()).replace("'", "")
    return {w.removesuffix("s") for w in re.sub(r"[^a-z0-9 ]", " ", core).split()} - {"the", "of", "and", "hall"}


def same_building(a: str, b: str) -> bool:
    return bool(building_words(a)) and building_words(a) == building_words(b)


assert same_building("St Ignatius Church Hall", "St Ignatius' Church - Richmond Catholic Parish")
assert same_building("St Pauls Church", "St Paul's Church")
assert same_building("St Gregory's the Great Primary School", "St Gregory the Great Primary School")
assert not same_building("Elwood College", "Elwood Primary School")
assert not same_building("Melton Primary School", "Melton South Primary School")


def tier(v: str, o: str, d: float, building: str):
    """0: same building nearby; 1: same name nearby, or anywhere in the same building (G-NAF and the VEC can place one
    building over NAMED apart: Bulleen's St Gregory's); 2: nearest; None: no match."""
    same = same_building(locations[v]["venue"], building)
    if d < NEAR and same:
        return 0
    if v == o and (d < NAMED or same):
        return 1
    return 2 if d < NEAR else None


def match_district(district: str, venues: list) -> dict:
    """2026 election-day venue → 2022 venue, one to one."""
    old = election_day.get(district, {})
    at = {v: (locations[v]["lat"], locations[v]["lng"]) for v in venues if v in locations and locations[v]["lat"] is not None}
    pairs = []
    for v, p in at.items():
        for o, (q, building) in old.items():
            d = km(p, q)
            if (t := tier(v, o, d, building)) is not None:
                pairs.append((t, d, v, o))
    matched = {}
    for t, d, v, o in sorted(pairs):
        if v not in matched and o not in matched.values():
            matched[v] = o
            if v != o:
                print(f"{('building', 'name', 'nearest')[t]}: {district}: {v} ({locations[v]['venue']}) ← {o} ({old[o][1]}), {d:.2f} km", file=sys.stderr)
    return matched


reported: dict[tuple, list] = {}  # (district, section) → 2026 venues
for district, venue, section in sqlite3.connect(sys.argv[3]).execute("""
    select d.name, v.name, v.section from venues v join districts d on d.id = v.district_id
    where v.section in ('Ordinary votes', 'Declaration votes') and not v.is_total order by d.name, v.section, v.name
"""):
    reported.setdefault((district, section), []).append(venue)

venues, votes = [], []
for (district, section), names in reported.items():
    matched = {v: o for o, v in DECLARATION.items()} if section == "Declaration votes" else match_district(district, names)
    for venue in names:
        if (old := matched.get(venue)) and (r := results.get((district, old))):
            venues.append([district, venue, old, r["Total Votes"] - r["Informal Votes"]])
            votes += [[district, venue, rpp, cand, n] for (rpp, cand), n in sorted(r["votes"].items(), key=str)]

districts = [[d, r["Total Votes"] - r["Informal Votes"]] for d, r in sorted(totals.items())]
district_votes = [[d, rpp, cand, n] for d, r in sorted(totals.items()) for (rpp, cand), n in sorted(r["votes"].items(), key=str)]
print(f"{len(venues)} venues matched, {len(votes)} candidate rows, {len(districts)} districts", file=sys.stderr)
json.dump({"venues": venues, "votes": votes, "districts": districts, "district_votes": district_votes}, sys.stdout, ensure_ascii=False, separators=(",", ":"))
