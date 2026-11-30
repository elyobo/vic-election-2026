---
og:
    title: First preferences by district
full_width: true
---

{@partial "freshness.md"}

Legislative Assembly first preferences: the VEC's published district totals, over every voting centre and vote type. The load checks that the centres add up to them. Share is of formal votes. Swing is the change in share, in percentage points, from the district's 2022 result (the boundaries haven't changed; parties by registered name, independents by name). Narracan's 2022 election was a supplementary one, so it has no 2022 comparison. The count is still going, and early and postal votes are counted later than election-day votes, so swings can shift as they come in. Rank is the candidate's place by votes in the district. Counts reporting is the share of centres and vote types with any votes; some, such as "Other early votes", may stay at zero, so it may never reach 100%. "Leading candidate", "Biggest gain" and "Biggest loss" show one row per district: the candidate with the most votes there, or whose share rose or fell most among those with a 2022 comparison; the party filter then picks districts where that party leads, or gained or lost most. Narracan has no 2022 comparison, so it isn't listed for gains and losses.

<!-- Dropdowns put their value into the SQL below unescaped, so each value doubles its apostrophes ("I'm Voting to Avoid the Fine"). -->

```sql districts
select distinct replace(district, '''', '''''') as value, district as label from vec.district_results order by 2
```

```sql parties
select distinct replace(party, '''', '''''') as value, party as label from vec.district_results order by 2
```

<Dropdown name=district data={districts} value=value label=label title="District" defaultValue={new URLSearchParams(globalThis.location?.search).get('district') ?? '%'}>
    <DropdownOption value="%" valueLabel="All districts"/>
</Dropdown>
<Dropdown name=party data={parties} value=value label=label title="Party" defaultValue={new URLSearchParams(globalThis.location?.search).get('party') ?? '%'}>
    <DropdownOption value="%" valueLabel="All parties"/>
</Dropdown>
<Dropdown name=show title="Show" defaultValue={new URLSearchParams(globalThis.location?.search).get('show') ?? 'all'}>
    <DropdownOption value="all" valueLabel="Every candidate"/>
    <DropdownOption value="lead" valueLabel="Leading candidate"/>
    <DropdownOption value="gain" valueLabel="Biggest gain"/>
    <DropdownOption value="loss" valueLabel="Biggest loss"/>
</Dropdown>
<UrlParams values={{ district: inputs.district.value, party: inputs.party.value, show: inputs.show.value }} defaults={{ district: '%', party: '%', show: 'all' }} />

```sql shares
with base as (
    select *, votes / formal as share, prior_votes / prior_formal as prior_share
    from vec.district_results
    where district like '${inputs.district.value}'
        and formal > 0
),
-- Ranked before the party filter, so it picks districts where that party leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district order by votes desc) as ranking,
        case '${inputs.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
    from base
),
ranked as (
    select *, row_number() over (partition by district order by key desc nulls last, votes desc) as place
    from keyed
)
select
    candidate,
    party,
    district,
    ranking,
    votes,
    formal,
    venues_reporting / venues as reporting,
    share,
    prior_share,
    swing,
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from ranked
where party like '${inputs.party.value}'
    and ('${inputs.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc
```

<DataTable data={shares} search=true rows=50>
    <Column id=candidate />
    <Column id=party />
    <Column id=district />
    <Column id=ranking title="Rank" />
    <Column id=votes fmt=num0 />
    <Column id=formal title="Formal votes" fmt=num0 />
    <Column id=reporting title="Counts reporting" fmt=pct0 />
    <Column id=share_cell title="Share" contentType=html align=right />
    <Column id=prior_share title="2022" fmt=pct1 />
    <Column id=swing title="Swing" fmt='+0.0;-0.0;0.0' />
</DataTable>
