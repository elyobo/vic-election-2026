-- UTC instants, so the browser can show them in Melbourne time whatever zone the site was built in.
-- results_updated and checked cover both counts; a declared district's page has no update time, so districts and
-- tcp_districts count only those still being updated, and declared counts the rest. checked is the latest page fetched from the VEC (snapshot loads don't count).
with pages as (
    select updated_utc, source, loaded_at from districts
    union all
    select updated_utc, source, loaded_at from tcp_districts
)
select
    (select max(updated_utc) from pages) as results_updated,
    (select min(updated_utc) from districts) as oldest_district_update,
    (select min(updated_utc) from tcp_districts) as oldest_tcp_update,
    (select max(case when source like 'http%' then loaded_at end) from pages) as checked,
    (select count(updated_utc) from districts) as districts,
    (select count(updated_utc) from tcp_districts) as tcp_districts,
    (select count(*) - count(updated_utc) from districts) as declared
