// Usage: bun extract.ts --all | --snapshots | <district | url | file.htm>...   (DB=results.sqlite by default)
// e.g. bun extract.ts Richmond "Box Hill"
// A district name fetches its first preference page and its 2CP page (data/2cp/, failed/2cp/).
// Pages load from their snapshot in data/ first; `load` is transactional, so one whose page then fails keeps it.
// Each page fetched from the VEC is saved back to data/, and a page that fails to load goes to failed/.
// A 2CP page that 404s isn't published, or was withdrawn to change the candidates, so its snapshot is dropped; unless
// more than MAX_WITHDRAWN snapshotted ones 404 at once, which looks like the VEC moving its pages, so they all fail.
// --snapshots loads data/ without fetching.
// Exits 3 if some pages failed (keeping any snapshot), 2 if any district is missing or a party has two ballot labels (1 is a crash).
import { unlink } from "node:fs/promises";
import nominations from "./seeds/candidates.json";
import { ambiguousParties, type Count, districtUrl, fetchText as get, fromCsv, load, open, parse, repair, toCsv, unload } from "./vec";

const CONCURRENCY = 5;
// Minimum ms between request starts. The VEC's firewall answers 999 after about 100 requests in a few minutes from
// GitHub's runners, but not from Australia, so the workflows set it.
const INTERVAL_MS = Number(Bun.env.VEC_INTERVAL_MS ?? 0);
let nextStart = 0;
const pace = () => {
  const now = Date.now(), wait = nextStart - now;
  nextStart = Math.max(nextStart, now) + INTERVAL_MS;
  return Bun.sleep(Math.max(wait, 0));
};
const MAX_WITHDRAWN = 10;
const COUNTS: Count[] = ["first", "2cp"];
const dir = (count: Count) => count === "2cp" ? "2cp/" : "";
const label = (district: string, count?: Count) => count === "2cp" ? `${district} (2CP)` : district;

const args = Bun.argv.slice(2);
if (!args.length) throw new Error("usage: bun extract.ts --all | --snapshots | <district | url | file.htm>...");
const db = open(Bun.env.DB ?? "results.sqlite");
type Job = { source: string; district?: string; count?: Count };
type Named = Required<Job>;
// Nominations are closed, so they list every district.
const named = (district: string) => COUNTS.map((count) => ({ source: districtUrl(district, count), district, count }));
const sources: Job[] = ["--all", "--snapshots"].includes(args[0])
  ? Object.keys(nominations).flatMap(named)
  : (await Promise.all(args.map(async (a) => /^https?:/.test(a) || (await Bun.file(a).exists()) ? [{ source: a }] : named(a)))).flat();
const districts = [...new Set(sources.flatMap((s) => s.district ?? []))];

for (const district of districts)
  for (const count of COUNTS) {
    const file = Bun.file(`data/${dir(count)}${district}.csv`);
    if (!(await file.exists())) continue;
    try { load(db, repair(fromCsv(district, await file.text(), count), nominations), file.name!); }
    catch (e) { console.error(`${label(district, count)}: snapshot not loaded: ${e}`); }
  }

const failures: Job[] = [];
const notFound: Named[] = []; // 2CP pages that 404
const fetching = args[0] !== "--snapshots";
const queue = fetching ? [...sources] : [];
const worker = async () => {
  for (let job; (job = queue.shift()); ) {
    const { source, district, count } = job;
    let html: string | undefined;
    try {
      if (source.startsWith("http")) await pace();
      html = source.startsWith("http") ? await get(source).catch((e) => {
        if (count === "2cp" && district && e.status === 404) return undefined;
        throw e;
      }) : await Bun.file(source).text();
      if (html === undefined) { notFound.push(job as Named); continue; }
      const published = await parse(html);
      if (district && published.district !== district) throw new Error(`${district}: page is for ${published.district}`);
      if (count && published.count !== count) throw new Error(`${label(district!, count)}: page is a ${published.count} page`);
      const parsed = repair(published, nominations);
      load(db, parsed, source);
      // A saved page may be older than the snapshot.
      if (source.startsWith("http")) await Bun.write(`data/${dir(parsed.count)}${parsed.district}.csv`, toCsv(published));
      console.log(`${label(parsed.district, parsed.count)}: ${parsed.columns.length} columns, ${parsed.rows.length} rows, ${parsed.updated ? `updated ${parsed.updated}` : "declared"}`);
    } catch (e) {
      failures.push(job);
      console.error(e instanceof Error && "mismatches" in e ? [String(e), e.mismatches] : String(e));
      if (html && district) await Bun.write(`failed/${dir(count!)}${district}.htm`, html).catch(() => {});
    }
  }
};
await Promise.all(Array.from({ length: Math.min(CONCURRENCY, queue.length) }, worker));

const tcpLoaded = () => new Set(db.query("SELECT name FROM tcp_districts").values().flat());
const withdrawn = notFound.filter((j) => tcpLoaded().has(j.district));
if (notFound.length) console.log("no 2CP page (404):", notFound.map((j) => j.district).join(", "));
if (withdrawn.length > MAX_WITHDRAWN) {
  console.error(`${withdrawn.length} published 2CP pages 404'd at once; keeping their snapshots`);
  failures.push(...withdrawn);
} else
  for (const { district, count } of withdrawn) {
    console.log(`${label(district, count)}: withdrawn, dropping its snapshot`);
    unload(db, district, count);
    await unlink(`data/${dir(count)}${district}.csv`);
  }

const loaded = new Set(db.query("SELECT name FROM districts").values().flat());
const loaded2cp = tcpLoaded();
const missing = [...districts.filter((d) => !loaded.has(d)), ...failures.filter((f) => !f.district).map((f) => f.source)];
console.log(`${fetching ? sources.length - failures.length : 0}/${sources.length} fetched, ${loaded.size} districts loaded, ${loaded2cp.size} with 2CP`);
const q = db.query(`SELECT SUM(venues) AS venues, SUM(venues_reporting) AS reporting, SUM(venues_all_informal) AS all_informal,
  SUM(zero_vote_candidates) AS zero_candidates, SUM(unexpected_zeros) AS unexpected_zeros,
  printf('%.1f%%–%.1f%%', 100 * MIN(informal_rate), 100 * MAX(informal_rate)) AS informal_range FROM district_quality`).get();
console.log("quality:", q);
const ambiguous = ambiguousParties(db);
if (ambiguous.length) console.error("registered parties with several ballot labels:", ambiguous);
const kept = (yes: boolean) => failures.filter((f) => f.district && (f.count === "2cp" ? loaded2cp : loaded).has(f.district) === yes);
if (kept(true).length) console.error("kept the snapshot:", kept(true).map((f) => label(f.district!, f.count)).join(", "));
// A district with no first preferences is in `missing`; this is a 2CP with no snapshot.
const lost = kept(false).filter((f) => f.count === "2cp");
if (lost.length) console.error("failed with no snapshot:", lost.map((f) => label(f.district!, f.count)).join(", "));
if (missing.length) console.error("missing:", missing.join(", "));
process.exitCode = missing.length || ambiguous.length ? 2 : failures.length ? 3 : 0;
