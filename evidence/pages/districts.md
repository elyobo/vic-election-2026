---
title: First preferences by district
full_width: true
---

{@partial "freshness.md"}

Legislative Assembly first preferences: the VEC's published district totals, over every voting centre and vote type. The load checks that the centres add up to them. Share is of formal votes. Swing is the change in share, in percentage points, from the district's 2022 result (the boundaries haven't changed; parties by registered name, independents by name). Narracan's 2022 election was a supplementary one, so it has no 2022 comparison. The count is still going, and early and postal votes are counted later than election-day votes, so swings can shift as they come in. Counts reporting is the share of centres and vote types with any votes; some, such as "Other early votes", may stay at zero, so it may never reach 100%.

<!-- Dropdowns put their value into the SQL below unescaped, so each value doubles its apostrophes ("I'm Voting to Avoid the Fine"). -->

```sql districts
select distinct replace(district, '''', '''''') as value, district as label from vec.district_results order by 2
```

```sql parties
select distinct replace(party, '''', '''''') as value, party as label from vec.district_results order by 2
```

<Dropdown name=district data={districts} value=value label=label title="District" defaultValue="%">
    <DropdownOption value="%" valueLabel="All districts"/>
</Dropdown>
<Dropdown name=party data={parties} value=value label=label title="Party" defaultValue="%">
    <DropdownOption value="%" valueLabel="All parties"/>
</Dropdown>

```sql shares
select
    candidate,
    party,
    district,
    votes,
    formal,
    venues_reporting / venues as reporting,
    votes / formal as share,
    prior_votes / prior_formal as prior_share,
    100 * (votes / formal - prior_votes / prior_formal) as swing,
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from vec.district_results
where district like '${inputs.district.value}'
    and party like '${inputs.party.value}'
    and formal > 0
order by share desc
```

<DataTable data={shares} search=true rows=50>
    <Column id=candidate />
    <Column id=party />
    <Column id=district />
    <Column id=votes fmt=num0 />
    <Column id=formal title="Formal votes" fmt=num0 />
    <Column id=reporting title="Counts reporting" fmt=pct0 />
    <Column id=share_cell title="Share" contentType=html align=right />
    <Column id=prior_share title="2022" fmt=pct1 />
    <Column id=swing title="Swing" fmt='+0.0;-0.0;0.0' />
</DataTable>
