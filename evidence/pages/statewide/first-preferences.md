---
title: First preferences
full_width: true
---

{@partial "freshness.md"}

Legislative Assembly first preferences, one row per candidate in each district (the VEC's published totals over every vote type, which the load checks the centres add up to) or at each voting centre and vote type (section subtotals excluded). Share is of formal votes. Swing is the change in share, in percentage points, since 2022: from the district's 2022 result (the boundaries haven't changed), or at the same place, for election-day centres in the same building as a 2022 one, else with the same name (within 1 km), else the nearest within 300 m, each 2022 centre matched at most once, and declaration votes by type. Parties match by registered name, independents by name. Narracan's 2022 election was a supplementary one, so it has no 2022 comparison. Early and postal votes are counted later than election-day votes, so swings can shift during the count. Rank is the candidate's place by votes in the district or at the centre. Counts reporting is the share of a district's centres and vote types with any votes; some, such as "Other early votes", may stay at zero. "Leading candidate", "Biggest gain" and "Biggest loss" show one row per district or centre: the candidate with the most votes, or whose share rose or fell most among those with a 2022 comparison. The party and candidate filters then pick the districts or centres where that party or candidate leads, or gained or lost most.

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
<Dropdown name=level title="Rows" defaultValue="district">
    <DropdownOption value="district" valueLabel="Districts"/>
    <DropdownOption value="centre" valueLabel="Voting centres"/>
</Dropdown>
<Dropdown name=district data={districts} value=value label=label title="District" defaultValue="%">
    <DropdownOption value="%" valueLabel="All districts"/>
</Dropdown>
<Dropdown name=party data={parties} value=value label=label title="Party" defaultValue="%">
    <DropdownOption value="%" valueLabel="All parties"/>
</Dropdown>
<!-- Hidden rather than left out for districts, so their inputs keep a value for the centre query. -->
<span class={inputs.level.value === 'centre' ? 'contents' : 'hidden'}>
<Dropdown name=candidate data={candidates} value=value label=label title="Candidate" defaultValue="%">
    <DropdownOption value="%" valueLabel="All candidates"/>
</Dropdown>
<Dropdown name=section data={sections} value=value label=label title="Vote type" defaultValue="%">
    <DropdownOption value="%" valueLabel="All vote types"/>
</Dropdown>
</span>
<Dropdown name=show title="Show" defaultValue="all">
    <DropdownOption value="all" valueLabel="Every candidate"/>
    <DropdownOption value="lead" valueLabel="Leading candidate"/>
    <DropdownOption value="gain" valueLabel="Biggest gain"/>
    <DropdownOption value="loss" valueLabel="Biggest loss"/>
</Dropdown>
<span class={inputs.level.value === 'centre' ? 'contents' : 'hidden'}>
<Slider name=min_formal title="Minimum formal votes" min=0 max=2000 step=50 defaultValue=0 />
</span>

```sql district_shares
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
    '/districts/' || slug || '/' as link,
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

```sql centre_shares
with base as (
    select
        *,
        votes / formal as share,
        -- A 2022 count under the minimum would give wild swings, so it's dropped like a 2026 one.
        case when prior_formal >= ${inputs.min_formal} then prior_votes / prior_formal end as prior_share
    from vec.results
    where district like '${inputs.district.value}'
        and section like '${inputs.section.value}'
        and formal > 0
        and formal >= ${inputs.min_formal}
),
-- Ranked before the party and candidate filters, so those pick centres where that party or candidate leads, or gained or lost most.
-- key sorts the wanted candidate first; for gain or loss it's null without a 2022 comparison.
keyed as (
    select
        *,
        100 * (share - prior_share) as swing,
        rank() over (partition by district, section, venue order by votes desc) as ranking,
        case '${inputs.show.value}' when 'gain' then share - prior_share when 'loss' then prior_share - share else share end as key
    from base
),
ranked as (
    select *, row_number() over (partition by district, section, venue order by key desc nulls last, votes desc) as place
    from keyed
)
select
    candidate,
    party,
    district,
    venue,
    section,
    ranking,
    votes,
    formal,
    share,
    prior_share,
    swing,
    prior_venue,
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from ranked
where candidate like '${inputs.candidate.value}'
    and party like '${inputs.party.value}'
    and ('${inputs.show.value}' = 'all' or (place = 1 and key > 0))
order by key desc
```

{#if inputs.level.value === 'centre'}

<DataTable data={centre_shares} search=true rows=50>
    <Column id=candidate />
    <Column id=party />
    <Column id=district />
    <Column id=venue title="Voting centre" />
    <Column id=ranking title="Rank" />
    <Column id=votes fmt=num0 />
    <Column id=formal title="Formal votes" fmt=num0 />
    <Column id=share_cell title="Share" contentType=html align=right />
    <Column id=prior_share title="2022" fmt=pct1 />
    <Column id=swing title="Swing" fmt='+0.0;-0.0;0.0' />
    <Column id=prior_venue title="2022 centre" />
</DataTable>

{:else}

<DataTable data={district_shares} search=true rows=50 link=link>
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

{/if}
