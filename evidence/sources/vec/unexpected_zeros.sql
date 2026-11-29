select d.name as district, z.candidate, z.venue, z.formal, z.expected
from unexpected_zeros z
join districts d on d.id = z.district_id
