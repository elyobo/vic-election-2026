---
title: Victorian state election 2026
full_width: true
---

{@partial "freshness.md"}

Legislative Assembly first preferences from the Victorian Electoral Commission's results by voting centre, with swings since 2022.

- [Districts](/districts/): one page per district with its results, map, competition, swing and voting centres.
- [First preferences by district](/first-preferences/by-district/): each district's totals over every vote type, with the swing from its 2022 result, or each district's leading candidate or biggest gain or loss.
- [First preferences by voting centre](/first-preferences/by-centre/): the same for each voting centre and vote type, filterable by district, party, candidate and vote type.
- [Results map](/map/): election-day voting centre catchments or whole districts, shaded by leading party, a party's share or swing, or the biggest gain or loss.
- [Competition](/competition/): every candidate's share by district or election-day voting centre, alphabetically or by a party's best first.
- [Swing scatter](/swing/): each candidate's swing by voting centre or district, against their party's 2022 share or another party's 2026 share.
- [Data quality](/quality/): the checks every load passes, and counts worth a second look.

<!-- Links are root-absolute: Evidence prefixes the base path to every markdown href, relative ones included. -->

## Statewide

```sql summary
select
    sum(total_votes * (1 - informal_rate)) as formal,
    sum(total_votes * informal_rate) / sum(total_votes) as informal_rate,
    sum(venues_reporting)::double / sum(venues) as reporting
from vec.district_quality
```

<BigValue data={summary} value=formal title="Formal votes counted" fmt=num0 />
<BigValue data={summary} value=informal_rate title="Informal" fmt=pct1 />
<BigValue data={summary} value=reporting title="Voting centres reporting" fmt=pct1 />

First preferences by party across every district. "Leads" counts districts where the party's candidate is ahead on first preferences, which isn't the same as winning the seat once preferences are distributed.

```sql parties
with ranked as (
    select *, rank() over (partition by district order by votes desc) as place
    from vec.district_results
),
totals as (
    select
        party,
        count(*) as candidates,
        sum(votes) as votes,
        sum(votes) / sum(sum(votes)) over () as share,
        count(*) filter (where place = 1 and votes > 0) as leads,
        min(colour) as colour,
        min(ink) as ink
    from ranked
    group by party
)
select
    *,
    -- Same party-coloured cell as the results tables; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(share / 0.6, 1)) || '%, transparent)'
        || case when share >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from totals
order by votes desc
```

<DataTable data={parties} rows=50>
    <Column id=party />
    <Column id=candidates title="Candidates" />
    <Column id=votes fmt=num0 />
    <Column id=share_cell title="Share" contentType=html align=right />
    <Column id=leads title="Leads" />
</DataTable>
