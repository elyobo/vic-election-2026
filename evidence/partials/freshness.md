```sql freshness
select * from vec.freshness
```

<script>
    const melbourne = (d) =>
        d ? new Date(d).toLocaleString('en-AU', { timeZone: 'Australia/Melbourne', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }) : '…';
</script>

<Alert status="info">
{#if !freshness[0] || freshness[0].results_updated}<b>VEC results as at {melbourne(freshness[0]?.results_updated)}</b>, the latest update across {freshness[0]?.districts} districts' first preferences (oldest {melbourne(freshness[0]?.oldest_district_update)}){#if freshness[0]?.tcp_districts}, and {freshness[0].tcp_districts} districts' 2CP counts (oldest {melbourne(freshness[0].oldest_tcp_update)}){/if}.{/if} {#if freshness[0]?.declared}Declared: {freshness[0].declared} districts, whose pages show no update time.{/if} Last checked {melbourne(freshness[0]?.checked)}; this site checks the VEC hourly. Counts are provisional. Results © Victorian Electoral Commission, <a href="https://www.vec.vic.gov.au/Legal">CC BY 4.0</a>.
</Alert>
