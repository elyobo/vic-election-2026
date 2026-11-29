// Usage: bun extract.ts --all | --snapshots | <district | url | file.htm>...   (DB=results.sqlite by default)
// e.g. bun extract.ts Richmond "Box Hill"
// Districts load from their snapshot in data/ first; `load` is transactional, so one whose page then fails keeps it.
// Each district fetched from the VEC is saved back to data/<district>.csv, and a page that fails to load goes to
// failed/<district>.htm. --snapshots loads data/ without fetching.
// Exits 3 if some districts kept their snapshot, 2 if any is missing or a party has two ballot labels (1 is a crash).
import nominations from "./seeds/candidates.json";
import { ambiguousParties, districtUrl, fetchText as get, fromCsv, load, open, parse, repair, toCsv } from "./vec";

const CONCURRENCY = 10; // be polite to the VEC

const args = Bun.argv.slice(2);
if (!args.length) throw new Error("usage: bun extract.ts --all | --snapshots | <district | url | file.htm>...");
const db = open(Bun.env.DB ?? "results.sqlite");
// Nominations are closed, so they list every district.
const sources: { source: string; district?: string }[] = ["--all", "--snapshots"].includes(args[0])
  ? Object.keys(nominations).map((district) => ({ source: districtUrl(district), district }))
  : await Promise.all(args.map(async (a) => /^https?:/.test(a) || (await Bun.file(a).exists()) ? { source: a } : { source: districtUrl(a), district: a }));
const districts = sources.flatMap((s) => s.district ?? []);

for (const district of districts) {
  const file = Bun.file(`data/${district}.csv`);
  if (!(await file.exists())) continue;
  try { load(db, repair(fromCsv(district, await file.text()), nominations), file.name!); }
  catch (e) { console.error(`${district}: snapshot not loaded: ${e}`); }
}

const failures: typeof sources = [];
const fetching = args[0] !== "--snapshots";
const queue = fetching ? [...sources] : [];
const worker = async () => {
  for (let job; (job = queue.shift()); ) {
    const { source, district } = job;
    let html: string | undefined;
    try {
      html = source.startsWith("http") ? await get(source) : await Bun.file(source).text();
      const published = await parse(html);
      if (district && published.district !== district) throw new Error(`${district}: page is for ${published.district}`);
      const parsed = repair(published, nominations);
      load(db, parsed, source);
      // A saved page may be older than the snapshot.
      if (source.startsWith("http")) await Bun.write(`data/${parsed.district}.csv`, toCsv(published));
      console.log(`${parsed.district}: ${parsed.columns.length} columns, ${parsed.rows.length} rows, updated ${parsed.updated}`);
    } catch (e) {
      failures.push(job);
      console.error(e instanceof Error && "mismatches" in e ? [String(e), e.mismatches] : String(e));
      if (html && district) await Bun.write(`failed/${district}.htm`, html).catch(() => {});
    }
  }
};
await Promise.all(Array.from({ length: Math.min(CONCURRENCY, queue.length) }, worker));

const loaded = new Set(db.query("SELECT name FROM districts").values().flat());
const missing = [...districts.filter((d) => !loaded.has(d)), ...failures.filter((f) => !f.district).map((f) => f.source)];
console.log(`${fetching ? sources.length - failures.length : 0}/${sources.length} fetched, ${loaded.size} districts loaded`);
const q = db.query(`SELECT SUM(venues) AS venues, SUM(venues_reporting) AS reporting, SUM(venues_all_informal) AS all_informal,
  SUM(zero_vote_candidates) AS zero_candidates, SUM(unexpected_zeros) AS unexpected_zeros,
  printf('%.1f%%–%.1f%%', 100 * MIN(informal_rate), 100 * MAX(informal_rate)) AS informal_range FROM district_quality`).get();
console.log("quality:", q);
const ambiguous = ambiguousParties(db);
if (ambiguous.length) console.error("registered parties with several ballot labels:", ambiguous);
if (failures.length) console.error("kept the snapshot:", failures.filter((f) => f.district && loaded.has(f.district)).map((f) => f.district).join(", "));
if (missing.length) console.error("missing:", missing.join(", "));
process.exitCode = missing.length || ambiguous.length ? 2 : failures.length ? 3 : 0;
