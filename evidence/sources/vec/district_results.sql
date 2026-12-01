-- One row per candidate per district, from the page's district total row (load's check ties it to the centre rows).
-- slug: the district's page under /districts/.
-- prior_*: the district's 2022 votes for the same party or independent (null if they didn't stand, or the district has no 2022 results).
select
    d.name as district,
    lower(replace(d.name, ' ', '-')) as slug,
    c.name as candidate,
    coalesce(c.party, 'Independent') as party,
    c.colour,
    c.ink,
    x.votes,
    g.formal,
    q.venues_reporting,
    q.venues,
    pd.formal as prior_formal,
    px.votes as prior_votes
from venue_counts g
join districts d on d.id = g.district_id
join district_quality q on q.district = d.name
join candidates c on c.district_id = g.district_id
join votes x on x.venue_id = g.venue_id and x.pos = c.pos
left join prior_districts pd on pd.district = d.name
left join prior_district_votes px on px.district = d.name and (px.rpp = c.rpp or px.candidate = c.name)
where g.is_total and g.section is null
