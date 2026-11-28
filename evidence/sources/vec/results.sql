-- One row per candidate per voting centre; section subtotals and district totals excluded.
select
    d.name as district,
    d.updated,
    vc.section,
    vc.name as venue,
    c.pos + 1 as ballot_position,
    c.name as candidate,
    coalesce(c.party, 'Independent') as party,
    c.colour,
    c.ink,
    x.votes,
    vc.formal
from venue_counts vc
join districts d on d.id = vc.district_id
join candidates c on c.district_id = vc.district_id
join votes x on x.venue_id = vc.venue_id and x.pos = c.pos
where not vc.is_total
