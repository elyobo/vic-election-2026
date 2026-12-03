---
title: Districts
full_width: true
hide_toc: true
---

{@partial "freshness.md"}

Every district, with its leading candidate on first preferences and on the [two-candidate-preferred](/statewide/two-candidate-preferred/) (2CP) count, each over every vote type. 2CP share is of the two candidates' votes; districts where the VEC hasn't published a 2CP count have no 2CP columns filled. Pick one for its results, map, competition, swing and voting centres together.

```sql districts
with ranked as (
    select *, row_number() over (partition by district order by votes desc) as place
    from vec.district_results
),
tcp as (
    select *, votes / tcp_votes as share, row_number() over (partition by district order by votes desc) as place
    from vec.tcp_results
    where section is null and tcp_votes > 0
)
select
    r.district,
    '/districts/' || r.slug || '/' as link,
    r.candidate,
    r.party,
    -- Same party-coloured cell as the results tables; the hidden zero-padded share keeps the table's sort numeric.
    '<span hidden>' || lpad(round(1000 * r.votes / r.formal)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || r.colour || ' '
        || round(15 + 85 * least(r.votes / r.formal / 0.6, 1)) || '%, transparent)'
        || case when r.votes / r.formal >= 0.3 then ';color:' || r.ink else '' end || '">'
        || printf('%.1f%%', 100 * r.votes / r.formal) || '</div>' as share_cell,
    t.candidate as tcp_candidate,
    t.party as tcp_party,
    -- 2CP cells shade from 50% to 75%, as on the 2CP page.
    '<span hidden>' || lpad(round(1000 * t.share)::int::varchar, 4, '0') || '</span>'
        || '<div style="text-align:right;padding:0 .4em;border-radius:3px;background:color-mix(in srgb, ' || t.colour || ' '
        || round(15 + 85 * least(greatest((t.share - 0.5) / 0.25, 0), 1)) || '%, transparent)'
        || case when t.share >= 0.625 then ';color:' || t.ink else '' end || '">'
        || printf('%.1f%%', 100 * t.share) || '</div>' as tcp_share_cell
from ranked r
left join tcp t on t.district = r.district and t.place = 1
where r.place = 1 and r.formal > 0
order by r.district
```

<DataTable data={districts} link=link search=true rows=100>
    <Column id=district />
    <Column id=candidate title="Leading" colGroup="First preferences" />
    <Column id=party colGroup="First preferences" />
    <Column id=share_cell title="Share" contentType=html align=right colGroup="First preferences" />
    <Column id=tcp_candidate title="Leading" colGroup="2CP" />
    <Column id=tcp_party title="Party" colGroup="2CP" />
    <Column id=tcp_share_cell title="Share" contentType=html align=right colGroup="2CP" />
</DataTable>
