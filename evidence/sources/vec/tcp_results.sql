-- Two-candidate-preferred (2CP) votes: one row per candidate per voting centre, plus the district total row (section null).
-- Districts appear once the VEC publishes their 2CP count. party, colour and ink come from the same candidate's first
-- preference column, so labels match the first preference pages.
-- tcp_votes: both candidates' votes, which the VEC's shares are of (miss-sorts excluded); share is null while it's 0.
select
    d.name as district,
    lower(replace(d.name, ' ', '-')) as slug,
    d.updated_utc,
    v.section,
    v.name as venue,
    c.name as candidate,
    coalesce(fc.party, 'Independent') as party,
    fc.colour,
    fc.ink,
    x.votes,
    sum(x.votes) over (partition by v.id) as tcp_votes,
    1.0 * x.votes / nullif(sum(x.votes) over (partition by v.id), 0) as share
from tcp_venues v
join tcp_districts d on d.id = v.district_id
join tcp_columns c on c.district_id = v.district_id and c.kind = 'candidate'
join tcp_votes x on x.venue_id = v.id and x.pos = c.pos
join districts fd on fd.name = d.name
join candidates fc on fc.district_id = fd.id and fc.name = c.name
where not v.is_total or v.section is null
