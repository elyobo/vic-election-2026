-- UTC instants, so the browser can show them in Melbourne time whatever zone the site was built in.
select
    max(updated_utc) as results_updated,
    min(updated_utc) as oldest_district_update,
    max(loaded_at) as checked,
    count(*) as districts
from districts
