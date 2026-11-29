---
title: Results map
full_width: true
---

{@partial "freshness.md"}

Each election-day voting centre's catchment, drawn as the part of its district closer to it than to any other centre there (a Voronoi diagram): it shows which centre is nearest, not where its voters live. Shaded by the leading candidate's party, or by the chosen party's share (optionally only where it leads); stronger colour is a higher share of formal votes. "Biggest gain" and "Biggest loss" shade by the party of the candidate whose share rose or fell most since 2022; stronger colour is a bigger swing, and "Leads only" and "Swing" don't apply. With a party chosen, "Swing" shades by its change in share instead: gains in green, losses in red, for centres matched to a 2022 one (see [first preferences by voting centre](/first-preferences/by-centre/)). Early, mobile and declaration votes have no catchment and aren't shown. Centres that couldn't be placed at their address are listed under the map. Switch "Areas" to districts to shade whole districts on every vote type, with swing against each district's 2022 result (the boundaries haven't changed).

```sql districts
select distinct district from vec.results order by 1
```

```sql parties
select distinct party from vec.results order by 1
```

```sql election_day
select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes'
```

```sql by_district
select district, candidate, party, colour, votes, formal, venues_reporting, venues, prior_formal, prior_votes
from vec.district_results
```

<!-- Filtering happens in the component, so the build prerenders one copy of the results, not one per selection. -->
<div class="flex flex-wrap items-center [&_.mb-10]:mb-4 [&_.w-40]:w-24 [&_.min-w-40]:min-w-0">
<Dropdown name=level title="Areas" defaultValue="centre">
    <DropdownOption value="centre" valueLabel="Centres"/>
    <DropdownOption value="district" valueLabel="Districts"/>
</Dropdown>
<Dropdown name=district data={districts} value=district title="District" defaultValue="%">
    <DropdownOption value="%" valueLabel="All districts"/>
</Dropdown>
<Dropdown name=party data={parties} value=party title="Party" defaultValue="%">
    <DropdownOption value="%" valueLabel="Leading candidate"/>
    <DropdownOption value="+" valueLabel="Biggest gain"/>
    <DropdownOption value="-" valueLabel="Biggest loss"/>
</Dropdown>
<Checkbox name=leads_only title="Leads only" />
<Checkbox name=intensity title="Shade by share" checked=true />
<Checkbox name=swing title="Swing" />
<Slider name=max_opacity title="Opacity" min=10 max=100 step=5 defaultValue=100 showMaxMin=false size=small />
</div>

<CellMap data={election_day} districtData={by_district} level={inputs.level.value} district={inputs.district.value} party={inputs.party.value} leadsOnly={inputs.leads_only} intensity={inputs.intensity} swing={inputs.swing} maxOpacity={inputs.max_opacity} />
