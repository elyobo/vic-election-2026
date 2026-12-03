---
title: Two-candidate preferred
full_width: true
---

{@partial "freshness.md"}

{@partial "tcp.md"}

Each district's 2CP count over every vote type: the candidate ahead, the other candidate, and the margin between them. See the [map](/statewide/map/) (show "Districts (2CP)") and each district's page for its count by voting centre.

```sql tcp
-- Every published district; share (and so the cell) is null where no 2CP votes are counted yet.
with totals as (
    select *, row_number() over (partition by district order by votes desc, candidate) as place
    from vec.tcp_results
    where section is null
)
select
    a.district,
    '/districts/' || a.slug || '/' as link,
    a.candidate,
    a.party,
    a.colour,
    b.candidate as other_candidate,
    b.party as other_party,
    a.votes - b.votes as margin,
    a.tcp_votes,
    a.tcp_votes > 0 as counted,
    -- The results tables' party-coloured cell, shaded from 50% to 75% as the map is; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * a.share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || a.colour || ' '
        || round(15 + 85 * least(greatest((a.share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when a.share >= 0.625 then ';color:' || a.ink else '' end || '">'
        || printf('%.1f%%', 100 * a.share) || '</div>' as share_cell
from totals a
join totals b on b.district = a.district and b.place = 2
where a.place = 1
order by a.district
```

```sql parties
with ahead as (
    select party, count(*) as districts from ${tcp} where counted group by party
),
counted as (
    select count(*) as n from ${tcp} where counted
),
first as (
    select party, sum(votes) as votes from vec.district_results group by party
),
formal as (
    select sum(formal) as formal from (select distinct district, formal from vec.district_results)
)
select
    f.party,
    coalesce(a.districts, 0) as districts,
    coalesce(a.districts, 0) / (select n from counted) as district_share,
    f.votes / (select formal from formal) as first_share,
    100 * (coalesce(a.districts, 0) / (select n from counted) - f.votes / (select formal from formal)) as difference
from first f
left join ahead a using (party)
-- A party with a proportional claim to at least one of the 88 districts, or ahead in one.
where f.votes / (select formal from formal) >= 1 / 88 or a.districts > 0
order by districts desc, first_share desc
```

```sql missing
select distinct district
from vec.district_results
where district not in (select district from vec.tcp_results)
order by district
```

<BigValue data={[{ n: tcp.filter((d) => d.counted).length }]} value=n title="2CP votes counted" fmt=num0 />
<BigValue data={[{ n: tcp.filter((d) => !d.counted).length }]} value=n title="Published, none counted" fmt=num0 />
<BigValue data={[{ n: missing.length }]} value=n title="Not yet published" fmt=num0 />

{#if missing.length}

No 2CP count published yet, so not shown here: {missing.map((d) => d.district).join(', ')}.

{/if}

## Districts ahead by party

Each party's districts ahead on 2CP, as a share of the {tcp.filter((d) => d.counted).length} districts with 2CP votes counted, beside its statewide first preference share (its candidates' votes over every district's formal votes, as on [first preferences](/statewide/first-preferences/)). Difference is the districts share minus the first preference share, in percentage points. Independents are counted together. Only parties with at least 1/88 of first preferences (1.1%, a proportional share of one district) or ahead in a district are listed.

<DataTable data={parties} rows=50>
    <Column id=party />
    <Column id=districts title="Districts ahead" />
    <Column id=district_share title="Share of districts" fmt=pct1 />
    <Column id=first_share title="First preference share" fmt=pct1 />
    <Column id=difference title="Difference" fmt='+0.0;-0.0;0.0' />
</DataTable>

## Districts

<DataTable data={tcp} link=link search=true rows=100>
    <Column id=district />
    <Column id=candidate title="Ahead" />
    <Column id=party />
    <Column id=share_cell title="2CP share" contentType=html align=right />
    <Column id=other_candidate title="Other candidate" />
    <Column id=other_party title="Other party" />
    <Column id=margin title="Margin (votes)" fmt=num0 />
    <Column id=tcp_votes title="2CP votes" fmt=num0 />
</DataTable>
