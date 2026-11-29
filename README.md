# vic-election-2026

Scrapes the Victorian Electoral Commission's 2026 state election results pages (Legislative Assembly first preferences by voting centre) into SQLite, compares them with 2022, and publishes an [Evidence](https://evidence.dev) site.

**Site: https://elyobo.github.io/vic-election-2026/**

A GitHub Actions workflow rebuilds and redeploys it hourly while the count runs.

## Running locally

Needs [mise](https://mise.jdx.dev). It installs Bun for the scraper and Node for Evidence.

```sh
mise run deps     # first time only
mise run view     # scrape, load and open the dev server
bun test          # runs against saved pages, not the network
```

Results © Victorian Electoral Commission, [CC BY 4.0](https://www.vec.vic.gov.au/Legal).
