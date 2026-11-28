select d.name as district, z.candidate, coalesce(c.party, 'Independent') as party, z.venue, z.formal, z.expected
from unexpected_zeros z
join districts d on d.id = z.district_id
join candidates c on c.district_id = z.district_id and c.name = z.candidate
