// Usage: bun extract.ts --all | <district | url | file.htm>...   (DB=results.sqlite by default)
// e.g. bun extract.ts Richmond "Box Hill"
import nominations from "./seeds/candidates.json";
import { ambiguousParties, check, districtUrl, fetchText as get, INDEX_URL, load, open, parse, parseIndex, repair } from "./vec";

const CONCURRENCY = 10; // be polite to the VEC

const args = Bun.argv.slice(2);
if (!args.length) throw new Error("usage: bun extract.ts --all | <district | url | file.htm>...");
const db = open(Bun.env.DB ?? "results.sqlite");
const all = args[0] === "--all";
const index = all ? await parseIndex(await get(INDEX_URL)) : null;
if (index && index.updated && index.updated === crawledAt()) {
  console.log(`unchanged since last full crawl (index updated ${index.updated})`);
  process.exit(0);
}
const sources = index
  ? index.districts.map(districtUrl)
  : await Promise.all(args.map(async (a) => /^https?:/.test(a) || (await Bun.file(a).exists()) ? a : districtUrl(a)));
if (!sources.length) throw new Error(`no districts found at ${INDEX_URL}`);

function crawledAt() {
  return (db.query("SELECT value FROM meta WHERE key = 'index_updated'").get() as { value: string } | null)?.value;
}
const failures: string[] = [];
const queue = [...sources];
const worker = async () => {
  for (let source; (source = queue.shift()); ) {
    try {
      const parsed = repair(await parse(source.startsWith("http") ? await get(source) : await Bun.file(source).text()), nominations);
      load(db, parsed, source);
      const bad = check(db, parsed.district);
      if (bad.length) { failures.push(parsed.district); console.warn(`${parsed.district}: totals mismatch`, bad); }
      console.log(`${parsed.district}: ${parsed.columns.length} columns, ${parsed.rows.length} rows, updated ${parsed.updated}`);
    } catch (e) {
      failures.push(source);
      console.error(String(e));
    }
  }
};
await Promise.all(Array.from({ length: Math.min(CONCURRENCY, sources.length) }, worker));

console.log(`${sources.length - failures.length}/${sources.length} loaded`);
const q = db.query(`SELECT SUM(venues) AS venues, SUM(venues_reporting) AS reporting, SUM(venues_all_informal) AS all_informal,
  SUM(zero_vote_candidates) AS zero_candidates, SUM(unexpected_zeros) AS unexpected_zeros,
  printf('%.1f%%–%.1f%%', 100 * MIN(informal_rate), 100 * MAX(informal_rate)) AS informal_range FROM district_quality`).get();
console.log("quality:", q);
const ambiguous = ambiguousParties(db);
if (ambiguous.length) { failures.push("party labels"); console.warn("registered parties with several ballot labels:", ambiguous); }
if (failures.length) { console.error("failed:", failures.join(", ")); process.exitCode = 1; }
// Only a complete, clean crawl may mark the index time as seen; otherwise a failed district would stay stale.
else if (index?.updated) db.run("INSERT OR REPLACE INTO meta VALUES ('index_updated', ?)", [index.updated]);
