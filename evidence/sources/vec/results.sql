-- One row per candidate per voting centre; section subtotals and district totals excluded.
-- prior_*: 2022 votes at the matched centre (null if none matched) for the same party or independent (null if they didn't stand).
select
    d.name as district,
    vc.section,
    vc.name as venue,
    c.name as candidate,
    coalesce(c.party, 'Independent') as party,
    c.colour,
    c.ink,
    x.votes,
    vc.formal,
    pv.prior_venue,
    pv.formal as prior_formal,
    px.votes as prior_votes
from venue_counts vc
join districts d on d.id = vc.district_id
join candidates c on c.district_id = vc.district_id
join votes x on x.venue_id = vc.venue_id and x.pos = c.pos
left join prior_venues pv on pv.district = d.name and pv.venue = vc.name
left join prior_votes px on px.district = d.name and px.venue = vc.name and (px.rpp = c.rpp or px.candidate = c.name)
where not vc.is_total
