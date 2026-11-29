---
title: First preferences by voting centre
full_width: true
---

{@partial "freshness.md"}


Legislative Assembly first preferences from the VEC. Share is of formal votes (total minus informal), as the VEC reports it. Section subtotals are excluded. Pick a candidate, or search the table.

<!-- Dropdowns put their value into the SQL below unescaped, so each value doubles its apostrophes (O'BRIEN, "I'm Voting to Avoid the Fine"). -->

```sql districts
select distinct replace(district, '''', '''''') as value, district as label from vec.results order by 2
```

```sql parties
select distinct replace(party, '''', '''''') as value, party as label from vec.results order by 2
```

```sql candidates
select distinct replace(candidate, '''', '''''') as value, candidate || ' (' || district || ')' as label
from vec.results
where district like '${inputs.district.value}'
order by candidate
```

```sql sections
select distinct replace(section, '''', '''''') as value, section as label from vec.results order by 2
```

<!-- Single-select with an "All" option: multi-selects that select everything prerender a copy of the result for every intermediate selection, blowing the build up to around 1 GB. -->
<Dropdown name=district data={districts} value=value label=label title="District" defaultValue="%">
    <DropdownOption value="%" valueLabel="All districts"/>
</Dropdown>
<Dropdown name=party data={parties} value=value label=label title="Party" defaultValue="%">
    <DropdownOption value="%" valueLabel="All parties"/>
</Dropdown>
<Dropdown name=candidate data={candidates} value=value label=label title="Candidate" defaultValue="%">
    <DropdownOption value="%" valueLabel="All candidates"/>
</Dropdown>
<Dropdown name=section data={sections} value=value label=label title="Vote type" defaultValue="%">
    <DropdownOption value="%" valueLabel="All vote types"/>
</Dropdown>
<Slider name=min_formal title="Minimum formal votes" min=0 max=2000 step=50 defaultValue=0 />

```sql shares
select
    candidate,
    party,
    district,
    venue,
    section,
    votes,
    formal,
    votes / formal as share,
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from vec.results
where district like '${inputs.district.value}'
    and candidate like '${inputs.candidate.value}'
    and party like '${inputs.party.value}'
    and section like '${inputs.section.value}'
    and formal > 0
    and formal >= ${inputs.min_formal}
order by share desc
```

<DataTable data={shares} search=true rows=50>
    <Column id=candidate />
    <Column id=party />
    <Column id=district />
    <Column id=venue title="Voting centre" />
    <Column id=votes fmt=num0 />
    <Column id=formal title="Formal votes" fmt=num0 />
    <Column id=share_cell title="Share" contentType=html align=right />
</DataTable>
