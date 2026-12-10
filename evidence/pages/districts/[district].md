---
full_width: true
hide_toc: true
---

{@partial "freshness.md"}

```sql info
select r.district, r.formal, q.informal_rate, r.venues_reporting / r.venues as reporting, q.declared
from (select distinct district, formal, venues_reporting, venues from vec.district_results where slug = '${params.district}') r
join vec.district_quality q on q.district = r.district
```

# {info[0]?.district}

<DocumentTitle title={info[0]?.district} />

Legislative Assembly results for one district: the two-candidate-preferred count, then first preferences. See [every district](/districts/).

{#if info[0]?.declared}

**Declared.** The VEC has declared this district's result.

{/if}

<BigValue data={info} value=formal title="Formal votes counted" fmt=num0 />
<BigValue data={info} value=informal_rate title="Informal" fmt=pct1 />
<BigValue data={info} value=reporting title="Counts reporting" fmt=pct1 />

```sql tcp
select
    *,
    '<span hidden>' || lpad(round(1000 * share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(greatest((share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when share >= 0.625 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * share) || '</div>' as share_cell
from vec.tcp_results
where district in (select district from ${info})
```

```sql tcp_total
select * from ${tcp} where section is null order by votes desc, candidate
```

## Two-candidate preferred

{@partial "tcp.md"}

{#if tcp_total[0]?.tcp_votes > 0}

<TcpBar a={tcp_total[0]} b={tcp_total[1]} />

{:else if tcp_total.length}

The VEC has published a 2CP count for this district, but no 2CP votes are counted yet.

{:else}

No 2CP results for this district: the VEC hasn't published its 2CP count.

{/if}

## First preferences

Share is of formal votes; swing is the change in share, in percentage points, since 2022 (parties by registered name, independents by name). See [first preferences](/statewide/first-preferences/) for how the totals and swings are worked out.

```sql candidates
select
    *,
    prior_votes / prior_formal as prior_share,
    100 * (votes / formal - prior_votes / prior_formal) as swing,
    -- Party-coloured cell, darker with higher share. The table sorts on the cell's text, so it starts with a hidden zero-padded share.
    '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
        || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
        || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
        || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
from vec.district_results
where district in (select district from ${info})
order by votes desc
```

<DataTable data={candidates} rows=50>
    <Column id=candidate />
    <Column id=party />
    <Column id=votes fmt=num0 />
    <Column id=share_cell title="Share" contentType=html align=right />
    <Column id=prior_share title="2022" fmt=pct1 />
    <Column id=swing title="Swing" fmt='+0.0;-0.0;0.0' />
</DataTable>

## Map

Each election-day voting centre's catchment: the part of the district closer to it than to any other centre (see the [maps](/statewide/map/)), or, with "Show" set to centre points, each centre as a dot at its location, its area in proportion to its formal votes. Shaded by the leading candidate's party, or the chosen party's share or, with "Swing", its change in share since 2022; "Biggest gain" and "Biggest loss" shade by the party whose share rose or fell most.

```sql election_day
select district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes
from vec.results
where section = 'Ordinary votes' and district in (select district from ${info})
```

<!-- Controls feed the components, not SQL, so the build prerenders one copy of each query per district. -->
<div class="flex flex-wrap items-center [&_.mb-10]:mb-4 [&_.w-40]:w-24 [&_.min-w-40]:min-w-0">
<Dropdown name=map_level title="Show" defaultValue="centre">
    <DropdownOption value="centre" valueLabel="Centre areas"/>
    <DropdownOption value="point" valueLabel="Centre points"/>
</Dropdown>
<Dropdown name=map_party data={candidates} value=party title="Party" defaultValue="%">
    <DropdownOption value="%" valueLabel="Leading candidate"/>
    <DropdownOption value="+" valueLabel="Biggest gain"/>
    <DropdownOption value="-" valueLabel="Biggest loss"/>
</Dropdown>
<Checkbox name=swing title="Swing" />
<Slider name=max_opacity title="Opacity" min=10 max=100 step=5 defaultValue=100 showMaxMin=false size=small />
</div>

{#if info[0]}
<CellMap data={election_day} tcpData={tcp} level={inputs.map_level.value} district={info[0].district} party={inputs.map_party.value} swing={inputs.swing} maxOpacity={inputs.max_opacity} height={480} />
{/if}

## Competition

Every candidate's share or vote count at each election-day voting centre with at least 200 formal votes, alphabetically, or best first for the party chosen under "Best for" (see [competition](/statewide/competition/)).

```sql centres
select venue as place, district, candidate, party, colour, votes, 100 * votes / formal as share
from ${election_day}
where formal >= 200
```

<Dropdown name=best_for data={candidates} value=party title="Best for" defaultValue="%">
    <DropdownOption value="%" valueLabel="Any (A–Z)"/>
</Dropdown>
<Dropdown name=measure title="Measure" defaultValue="share">
    <DropdownOption value="share" valueLabel="Share (%)"/>
    <DropdownOption value="votes" valueLabel="Votes"/>
</Dropdown>

<DotPlot data={centres} party={inputs.best_for.value} measure={inputs.measure.value} />

## Swing

Each point is a candidate's swing since 2022, in percentage points of formal votes, at one election-day voting centre, against their party's 2022 share or another party's 2026 share (see the [swings](/statewide/swing/) for how to read it). Only candidates with a 2022 comparison are shown, at centres with at least 200 formal votes in both years.

<!-- The X axis value goes into the SQL below unescaped, so it doubles its apostrophes ("I'm Voting to Avoid the Fine"). -->

```sql against
select distinct replace(party, '''', '''''') as value, party || ' 2026 share' as label
from ${candidates}
where party <> 'Independent'
order by 2
```

<Dropdown name=swing_x data={against} value=value label=label title="X axis" defaultValue="own">
    <DropdownOption value="own" valueLabel="Own 2022 share"/>
</Dropdown>

```sql swing_points
with shares as (
    select venue, candidate, party, 100 * votes / formal as share, 100 * prior_votes / prior_formal as prior_share
    from ${election_day}
    where formal >= 200 and prior_formal >= 200
),
other as (
    select venue, sum(share) as other_share
    from shares
    where party = '${inputs.swing_x.value}'
    group by all
)
select
    candidate || '<br>' || venue || '<br>' || party
        || printf('<br>2022: %.1f%%<br>2026: %.1f%%<br>Swing: %+.1f', prior_share, share, share - prior_share)
        || case when '${inputs.swing_x.value}' = 'own' then '' else printf('<br>%s 2026: %.1f%%', '${inputs.swing_x.value}', coalesce(other_share, 0)) end as tooltip,
    party,
    case when '${inputs.swing_x.value}' = 'own' then prior_share else coalesce(other_share, 0) end as x,
    share - prior_share as swing
from shares
left join other using (venue)
where prior_share is not null
    -- A party against its own 2026 share would slope up by construction.
    and ('${inputs.swing_x.value}' = 'own' or party <> '${inputs.swing_x.value}')
order by party, tooltip
```

<ScatterPlot
    data={swing_points}
    x=x
    y=swing
    series=party
    seriesColors={Object.fromEntries(candidates.map((c) => [c.party, c.colour]))}
    tooltipTitle=tooltip
    seriesOptions={{ tooltip: { formatter: (p) => p.value[2] } }}
    outlineColor='#888'
    outlineWidth=0.5
    xFmt='0.0'
    yFmt='+0.0;-0.0;0.0'
    xMin=0
    xAxisTitle={inputs.swing_x.value === 'own' ? '2022 share (%)' : `${inputs.swing_x.label} (%)`}
    yAxisTitle="Swing (points)"
    chartAreaHeight=400
    emptySet=pass
    emptyMessage="No centre here has a 2022 comparison."
>
    <ReferenceLine y=0 />
</ScatterPlot>

## Voting centres

### First preferences

Every voting centre and vote type with formal votes counted, with each candidate's share, candidates in order of district votes.

```sql venues
select * from (
    pivot (
        select
            venue,
            section,
            formal,
            candidate,
            '<span hidden>' || lpad(round(1000 * votes / formal)::int::varchar, 4, '0') || '</span>'
                || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || colour || ' '
                || round(15 + 85 * least(votes / formal / 0.6, 1)) || '%, transparent)'
                || case when votes / formal >= 0.3 then ';color:' || ink else '' end || '">'
                || printf('%.1f%%', 100 * votes / formal) || '</div>' as share_cell
        from vec.results
        where formal > 0 and district in (select district from ${info})
    )
    on candidate
    using first(share_cell)
)
order by formal desc
```

<DataTable data={venues} search=true rows=50 wrapTitles=true>
    <Column id=venue />
    <Column id=section title="Vote type" />
    <Column id=formal title="Formal votes" fmt=num0 />
    {#each candidates as c}
    <Column id={c.candidate} title={c.candidate} contentType=html align=right />
    {/each}
</DataTable>

### Two-candidate preferred

{#if tcp_total[0]?.tcp_votes > 0}

Every voting centre and vote type with 2CP votes counted, with each of the two candidates' share of 2CP votes.

```sql tcp_venues
select * from (
    pivot (select venue, section, tcp_votes, candidate, share_cell from ${tcp} where section is not null and tcp_votes > 0)
    on candidate
    using first(share_cell)
)
order by tcp_votes desc
```

<DataTable data={tcp_venues} search=true rows=20 wrapTitles=true>
    <Column id=venue />
    <Column id=section title="Vote type" />
    <Column id=tcp_votes title="2CP votes" fmt=num0 />
    {#each tcp_total as c}
    <Column id={c.candidate} title={c.candidate} contentType=html align=right />
    {/each}
</DataTable>

{:else}

No 2CP votes counted for this district yet.

{/if}
