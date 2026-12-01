---
title: Districts
full_width: true
---

{@partial "freshness.md"}

Every district, with its leading candidate on first preferences over every vote type. Pick one for its results, map, competition, swing and voting centres together.

```sql districts
with ranked as (
    select *, row_number() over (partition by district order by votes desc) as place
    from vec.district_results
)
select
    district,
    '/districts/' || slug || '/' as link,
    candidate,
    party,
    venues_reporting / venues as reporting,
    -- Same party-coloured cell as the results tables; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from ranked
where place = 1 and formal > 0
order by district
```

<DataTable data={districts} link=link search=true rows=100>
    <Column id=district />
    <Column id=candidate title="Leading candidate" />
    <Column id=party />
    <Column id=share_cell title="Share" contentType=html align=right />
    <Column id=reporting title="Counts reporting" fmt=pct0 />
</DataTable>
