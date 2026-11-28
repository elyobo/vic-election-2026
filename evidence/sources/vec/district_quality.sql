select
    district,
    -- As published, Melbourne local; dd/mm so Evidence keeps it as text rather than a zone-less date.
    strftime('%d/%m %H:%M', updated) as updated,
    candidates, venues, venues_reporting, venues_all_informal, total_votes, informal_rate,
    zero_vote_candidates, unexpected_zeros
from district_quality
