---
title: Swing scatter
full_width: true
---

{@partial "freshness.md"}

Each point is a candidate's swing since 2022, in percentage points of formal votes, at one election-day voting centre or across one district (every vote type). Against their party's 2022 share, a party that lost the same proportion everywhere falls on a line through the origin: it loses more points where it started higher, so look for points off that line. Against another party's 2026 share, points show whether a party gained or lost where that party polled well; where it didn't stand, its share counts as 0. Only candidates with a 2022 comparison are shown (see [first preferences by voting centre](/first-preferences/by-centre/) for how centres are matched); centres with under 200 formal votes in either year are left out, as small counts give wild swings. The count is still going, and early and postal votes are counted later than election-day votes, so district swings can shift as they come in. Independents can't be chosen for the x axis, as they aren't one party.

<!-- Dropdowns put their value into the SQL below unescaped, so each value doubles its apostrophes ("I'm Voting to Avoid the Fine"). Party and District list only what has a 2022 comparison, so no choice gives an empty chart. -->

```sql districts
select distinct replace(district, '''', '''''') as value, district as label from vec.results where prior_votes is not null order by 2
```

```sql parties
select distinct replace(party, '''', '''''') as value, party as label, colour from vec.results where prior_votes is not null order by 2
```

```sql against
select distinct replace(party, '''', '''''') as value, party || ' 2026 share' as label from vec.results where party <> 'Independent' order by 2
```

<Dropdown name=level title="Points" defaultValue="centre">
    <DropdownOption value="centre" valueLabel="Voting centres"/>
    <DropdownOption value="district" valueLabel="Districts"/>
</Dropdown>
<Dropdown name=district data={districts} value=value label=label title="District" defaultValue="%">
    <DropdownOption value="%" valueLabel="All districts"/>
</Dropdown>
<Dropdown name=party data={parties} value=value label=label title="Party" defaultValue="%">
    <DropdownOption value="%" valueLabel="All parties"/>
</Dropdown>
<Dropdown name=x data={against} value=value label=label title="X axis" defaultValue="own">
    <DropdownOption value="own" valueLabel="Own 2022 share"/>
</Dropdown>

```sql points
with shares as (
    select 'centre' as level, district, venue || ' (' || district || ')' as place, candidate, party, 100 * votes / formal as share, 100 * prior_votes / prior_formal as prior_share
    from vec.results
    where section = 'Ordinary votes' and formal >= 200 and prior_formal >= 200
    union all
    select 'district', district, district, candidate, party, 100 * votes / formal, 100 * prior_votes / prior_formal
    from vec.district_results
    where formal > 0 and prior_formal > 0
),
other as (
    select level, place, sum(share) as other_share
    from shares
    where party = '${inputs.x.value}'
    group by all
)
select
    candidate || '<br>' || place || '<br>' || party
        || printf('<br>2022: %.1f%%<br>2026: %.1f%%<br>Swing: %+.1f', prior_share, share, share - prior_share)
        || case when '${inputs.x.value}' = 'own' then '' else printf('<br>%s 2026: %.1f%%', '${inputs.x.value}', coalesce(other_share, 0)) end as tooltip,
    party,
    case when '${inputs.x.value}' = 'own' then prior_share else coalesce(other_share, 0) end as x,
    share - prior_share as swing
from shares
left join other using (level, place)
where level = '${inputs.level.value}'
    and district like '${inputs.district.value}'
    and party like '${inputs.party.value}'
    and prior_share is not null
    -- A party against its own 2026 share would slope up by construction.
    and ('${inputs.x.value}' = 'own' or party <> '${inputs.x.value}')
order by party, tooltip
```

<ScatterPlot
    data={points}
    x=x
    y=swing
    series=party
    seriesColors={Object.fromEntries(parties.map((c) => [c.label, c.colour]))}
    tooltipTitle=tooltip
    seriesOptions={{ tooltip: { formatter: (p) => p.value[2] } }}
    outlineColor='#888'
    outlineWidth=0.5
    xFmt='0.0'
    yFmt='+0.0;-0.0;0.0'
    xMin=0
    xAxisTitle={inputs.x.value === 'own' ? '2022 share (%)' : `${inputs.x.label} (%)`}
    yAxisTitle="Swing (points)"
    chartAreaHeight=500
>
    <ReferenceLine y=0 />
</ScatterPlot>
