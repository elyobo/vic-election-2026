---
title: Strongholds
full_width: true
---

{@partial "freshness.md"}

Every candidate's share of formal votes in the chosen party's 100 best election-day voting centres, or every district where it stood (all vote types), best first. Centres with under 200 formal votes are left out, as small counts give extreme shares. For independents, a row ranks by its best-polling independent. Idea from [Ben Raue](https://www.tallyroom.com.au/)'s charts at The Tally Room.

```sql parties
select distinct party from vec.results order by 1
```

```sql centres
select venue || ' (' || district || ')' as place, candidate, party, colour, 100 * votes / formal as share
from vec.results
where section = 'Ordinary votes' and formal >= 200
```

```sql districts
select district as place, candidate, party, colour, 100 * votes / formal as share
from vec.district_results
where formal > 0
```

<Dropdown name=level title="Rows" defaultValue="district">
    <DropdownOption value="district" valueLabel="Districts"/>
    <DropdownOption value="centre" valueLabel="Voting centres"/>
</Dropdown>
<Dropdown name=party data={parties} value=party title="Best for" defaultValue="One Nation Victoria"/>

<!-- Filtering happens in the component, so the build prerenders one copy of the results, not one per selection. -->
<DotPlot data={inputs.level.value === 'centre' ? centres : districts} party={inputs.party.value} />
