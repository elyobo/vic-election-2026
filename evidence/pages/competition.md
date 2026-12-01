---
title: Competition
full_width: true
---

{@partial "freshness.md"}

Each candidate's share of formal votes, or vote count, with one row per district (all vote types) or election-day voting centre. Rows are alphabetical; choose a party under "Best for" to sort by its best first. At most 100 centres are shown, or every centre in the chosen district. Centres with under 200 formal votes are left out. Independents rank by their best-polling independent. Idea from [Ben Raue](https://www.tallyroom.com.au/)'s charts at The Tally Room.

```sql parties
select distinct party from vec.results order by 1
```

```sql centres
select venue || ' (' || district || ')' as place, district, candidate, party, colour, votes, 100 * votes / formal as share
from vec.results
where section = 'Ordinary votes' and formal >= 200
```

```sql district_names
select distinct district from vec.results order by 1
```

```sql districts
select district as place, district, candidate, party, colour, votes, 100 * votes / formal as share
from vec.district_results
where formal > 0
```

<Dropdown name=level title="Rows" defaultValue="district">
    <DropdownOption value="district" valueLabel="Districts"/>
    <DropdownOption value="centre" valueLabel="Voting centres"/>
</Dropdown>
{#if inputs.level.value === 'centre'}
<Dropdown name=district data={district_names} value=district title="District" defaultValue="%">
    <DropdownOption value="%" valueLabel="All districts"/>
</Dropdown>
{/if}
<Dropdown name=party data={parties} value=party title="Best for" defaultValue="%">
    <DropdownOption value="%" valueLabel="Any (A–Z)"/>
</Dropdown>
<Dropdown name=measure title="Measure" defaultValue="share">
    <DropdownOption value="share" valueLabel="Share (%)"/>
    <DropdownOption value="votes" valueLabel="Votes"/>
</Dropdown>

<!-- Filtering happens in the component, so the build prerenders one copy of the results, not one per selection. -->
<DotPlot data={inputs.level.value === 'centre' ? centres : districts} party={inputs.party.value} district={inputs.level.value === 'centre' ? inputs.district.value : '%'} measure={inputs.measure.value} />
