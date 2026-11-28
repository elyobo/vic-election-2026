---
title: Data quality
full_width: true
---

**Hard checks** fail the load, so anything shown here has passed them: every voting centre, section subtotal and district total reconciles with the page's own totals; every candidate on a page matches exactly one nominated candidate; each registered party appears under one ballot label.

**Soft signals** below can legitimately happen, especially mid-count, but are worth a look.

```sql summary
select
    count(*) as districts,
    sum(venues_reporting) as venues_reporting,
    sum(venues) as venues,
    sum(venues_reporting)::double / sum(venues) as reporting_share,
    sum(zero_vote_candidates) as zero_vote_candidates,
    sum(unexpected_zeros) as unexpected_zeros,
    sum(venues_all_informal) as venues_all_informal
from vec.district_quality
```

<BigValue data={summary} value=districts title="Districts loaded" />
<BigValue data={summary} value=reporting_share title="Voting centres reporting" fmt=pct0 />
<BigValue data={summary} value=zero_vote_candidates title="Candidates with no votes" />
<BigValue data={summary} value=unexpected_zeros title="Unexpected zeros" />
<BigValue data={summary} value=venues_all_informal title="Centres all informal" />

## Unexpected zeros

A candidate got no votes at a voting centre where their district-wide share predicts at least 5. If votes were spread evenly, the chance of a zero would be under 1%. They aren't spread evenly, so these are leads to check, not errors.

```sql zeros
select * from vec.unexpected_zeros order by expected desc
```

<DataTable data={zeros} rows=25>
    <Column id=district />
    <Column id=venue title="Voting centre" />
    <Column id=candidate />
    <Column id=formal title="Formal votes" fmt=num0 />
    <Column id=expected title="Expected votes" fmt=num1 />
</DataTable>

## By district

Centres reporting counts those with any votes; some, such as "Other early votes", may stay at zero. Informal rate is informal votes over all votes.

```sql districts
select
    district,
    -- VEC times are Melbourne local with no zone; as text so Evidence doesn't shift them to UTC.
    strftime(updated::timestamp, '%d/%m %H:%M') || ' AEDT' as updated,
    venues_reporting::double / venues as reporting_share,
    total_votes,
    informal_rate,
    zero_vote_candidates,
    unexpected_zeros
from vec.district_quality
order by informal_rate desc
```

<DataTable data={districts} search=true rows=88>
    <Column id=district />
    <Column id=updated title="Page updated" />
    <Column id=reporting_share title="Centres reporting" fmt=pct0 />
    <Column id=total_votes title="Votes" fmt=num0 />
    <Column id=informal_rate title="Informal" fmt=pct1 contentType=colorscale colorScale={['#fdf3e7', '#c2610c']} />
    <Column id=zero_vote_candidates title="No-vote candidates" />
    <Column id=unexpected_zeros title="Unexpected zeros" />
</DataTable>
