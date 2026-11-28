# Converts the VEC "Candidate information spreadsheet" (.xls) to {district: {ballot name: registered party or null}}.
# Contact details in the spreadsheet are deliberately dropped.
# Usage: uvx --with xlrd python -I seeds/candidates.py <candidates.xls> > seeds/candidates.json
import json, re, sys
import xlrd

sheet = xlrd.open_workbook(sys.argv[1]).sheet_by_index(0)
out: dict[str, dict[str, str | None]] = {}
district = None
for r in range(sheet.nrows):
    first, *rest = [str(v).strip() for v in sheet.row_values(r)]
    if m := re.fullmatch(r"(.+) (District|Region)", first):
        district = m[1] if m[2] == "District" else None  # Regions are the upper house
    elif district and first and first != "Candidates" and not first.startswith("("):
        out.setdefault(district, {})[first] = rest[3] or None
json.dump(out, sys.stdout, indent=1, ensure_ascii=False)
