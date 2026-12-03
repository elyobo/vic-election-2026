---
title: Victorian state election 2026
full_width: true
---

{@partial "freshness.md"}

Legislative Assembly first preferences and two-candidate-preferred (2CP) counts from the Victorian Electoral Commission's results by voting centre, with first preference swings since 2022.

- [Districts](/districts/): one page per district with its two-candidate-preferred and first preference results, map, competition, swing and voting centres.
- Statewide:
  - [Competition](/statewide/competition/): every candidate's share by district or election-day voting centre, alphabetically or by a party's best first.
  - [First preferences](/statewide/first-preferences/): each candidate's votes, share and swing from 2022 by district or by voting centre and vote type, or each one's leading candidate or biggest gain or loss.
  - [Maps](/statewide/map/): election-day voting centre catchments or whole districts, shaded by leading party, a party's share or swing, or the biggest gain or loss; or districts by their two-candidate-preferred leader.
  - [Swings](/statewide/swing/): each candidate's swing by voting centre or district, against their party's 2022 share or another party's 2026 share.
  - [Two-candidate preferred](/statewide/two-candidate-preferred/): each district's 2CP leader and margin, and districts ahead by party beside its first preference share.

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
