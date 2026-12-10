import { Database } from "bun:sqlite";
import partyColours from "./seeds/party_colours.json";
import results2022 from "./seeds/results_2022.json";

// VEC_BASE lets tests serve pages locally.
const BASE = Bun.env.VEC_BASE ?? "https://www.vec.vic.gov.au/results/2026-results/district-election-page/results-by-district";
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export type Kind = "candidate" | "missort" | "informal" | "total";
/** Which count a page reports: first preferences, or the two-candidate-preferred (2CP) count. */
export type Count = "first" | "2cp";
/** `affiliation` is the label printed on the results page; `rpp` is the registered party from the nominations list. */
export type Column = { name: string; affiliation: string | null; kind: Kind; rpp?: string | null };
/** District -> ballot name -> registered party (null if none), from seeds/candidates.json. */
export type Nominations = Record<string, Record<string, string | null>>;
export type Row = { section: string | null; name: string; isTotal: boolean; counts: number[] };
export type Parsed = { district: string; count: Count; updated: string | null; columns: Column[]; rows: Row[] };

export const districtUrl = (district: string, count: Count = "first") => {
  const name = district.trim().replace(/\s+/g, "-");
  const slug = `${name}-District-results`;
  return `${BASE}/${slug}/${count === "2cp" ? `${name}-2CP-results` : slug}-by-voting-centre`;
};

/** Table prefix: 2CP loads go into tcp_districts, tcp_columns etc., so first preference queries never see them. */
const prefix = (count: Count) => count === "2cp" ? "tcp_" : "";

/**
 * GET with retries on network errors, timeouts, 429 and 5xx (including the VEC's 999), honouring Retry-After (seconds, capped).
 * The VEC sends `no-store` with no ETag or Last-Modified, so there is nothing to revalidate against.
 */
export async function fetchText(url: string, { attempts = 4, baseDelayMs = 1000, timeoutMs = 30_000, maxRetryAfterS = 60 } = {}): Promise<string> {
  for (let attempt = 1; ; attempt++) {
    let retryAfter: number | null = null;
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
      if (r.ok) return await r.text();
      const err = Object.assign(new Error(`${url}: HTTP ${r.status}`), { status: r.status });
      // The VEC answers too many requests at once with 999, which this retries as it's over 500.
      if (r.status !== 429 && r.status < 500) throw Object.assign(err, { fatal: true });
      retryAfter = Math.min(Number(r.headers.get("retry-after")) || 0, maxRetryAfterS) || null;
      if (attempt >= attempts) throw err;
    } catch (e) {
      if ((e as { fatal?: boolean }).fatal || attempt >= attempts) throw e;
    }
    await Bun.sleep(retryAfter ? retryAfter * 1000 : baseDelayMs * 2 ** (attempt - 1) * (0.5 + Math.random()));
  }
}

// HTMLRewriter passes text through undecoded; the VEC pages only use decimal entities and the basic named ones.
const NAMED: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (s: string) =>
  s.replace(/&(?:#(\d+)|(\w+));/g, (m, dec, name) => (dec ? String.fromCodePoint(+dec) : NAMED[name] ?? m));
const clean = (s: string) => decode(s).replace(/\s+/g, " ").trim();
const kindOf = (name: string): Kind =>
  name === "Informal votes" ? "informal" : name === "Total votes polled" ? "total" : name === "Miss-sorts" ? "missort" : "candidate";

/** "2026-11-29T09:30:11" in Melbourne local time -> "2026-11-28T22:30:11Z", following daylight saving. */
export function melbourneToUtc(local: string) {
  const [y, mo, d, h, mi, s] = local.split(/[-T:]/).map(Number);
  const wall = Date.UTC(y, mo - 1, d, h, mi, s);
  const parts = (ms: number) =>
    Object.fromEntries(MELBOURNE.formatToParts(ms).map((p) => [p.type, Number(p.value)])) as Record<string, number>;
  const offset = (ms: number) => { const p = parts(ms); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - ms; };
  const utc = wall - offset(wall - offset(wall)); // second pass settles times near a daylight saving change
  return new Date(utc).toISOString().replace(/\.\d{3}Z$/, "Z");
}
const MELBOURNE = new Intl.DateTimeFormat("en-AU", {
  timeZone: "Australia/Melbourne", hourCycle: "h23",
  year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric",
});

// "Sunday, 29 November 2026 09:05:11" -> "2026-11-29T09:05:11" (Melbourne local time, as published).
const isoLocal = (s: string) => {
  const m = s.match(/(\d{1,2}) (\w+) (\d{4}) (\d{2}:\d{2}:\d{2})/);
  const month = m && MONTHS.indexOf(m[2]) + 1;
  if (!m || !month) return null;
  return `${m[3]}-${String(month).padStart(2, "0")}-${m[1].padStart(2, "0")}T${m[4]}`;
};

const isTotal = (section: string | null, name: string) => section === null || name.endsWith(" total");

export async function parse(html: string): Promise<Parsed> {
  let title = "";
  let updated: string | null = null;
  let declared = false;
  const columns: Omit<Column, "kind">[] = [];
  const raw: string[][] = [];
  let row: string[] = [];
  let text = "";
  const capture = (done: (s: string) => void) => ({
    text(t: { text: string }) { text += t.text; },
    element(el: HTMLRewriterTypes.Element) { text = ""; el.onEndTag(() => done(clean(text))); },
  });

  await new HTMLRewriter()
    .on("h1", capture((s) => { title ||= s; }))
    .on("p", capture((s) => { if (s.startsWith("Last updated:")) updated ??= isoLocal(s); }))
    .on("h2", capture((s) => { declared ||= /^elected member$/i.test(s); }))
    .on("table thead th a", capture((s) => { columns.push({ name: s, affiliation: null }); }))
    .on("table thead th div div", capture((s) => { columns.at(-1)!.affiliation = s || null; }))
    .on("table tbody tr", { element(el) { row = []; el.onEndTag(() => { raw.push(row); }); } })
    .on("table tbody td", capture((s) => { row.push(s); }))
    .transform(new Response(html))
    .text();

  // 2CP headings vary: "X 2CP by voting centre", "X 2CP results by voting centre", "X District 2CP results by voting centre".
  const [, district, type] = title.match(/^(.+?)(?: district)? (district|2CP)(?: results)? by voting centre$/i) ?? [];
  if (!district) throw new Error(`not a district-by-voting-centre page (h1: ${JSON.stringify(title)})`);
  const count: Count = type.toUpperCase() === "2CP" ? "2cp" : "first";
  if (columns.length < 3) throw new Error(`${district}: no results table found`);
  // A declared district's page names the elected member and drops its update time; a null time is how it's marked.
  if (declared) updated = null;
  else if (!updated) throw new Error(`${district}: no "Last updated" time`);
  columns.shift(); // blank corner cell

  const rows: Row[] = [];
  let section: string | null = null;
  for (const [name, ...values] of raw) {
    if (values.length !== columns.length) throw new Error(`${district}/${name}: ${values.length} cells, expected ${columns.length}`);
    if (values.every((v) => v === "")) { section = name; continue; }
    if (values.some((v) => v.endsWith("%"))) continue; // derivable from counts
    const counts = values.map((v, i) => {
      const n = Number(v.replace(/,/g, ""));
      if (v === "" || !Number.isInteger(n)) throw new Error(`${district}/${name}[${columns[i].name}]: not a count: ${JSON.stringify(v)}`);
      return n;
    });
    rows.push({ section, name, isTotal: isTotal(section, name), counts });
  }
  return validate({ district, count, updated, columns: columns.map((c) => ({ ...c, kind: kindOf(c.name) })), rows });
}

/** Checks `check` can't make: it compares the rows that are there, so it passes a table with rows missing. */
export function validate(p: Parsed): Parsed {
  for (const r of p.rows)
    if (r.counts.length !== p.columns.length || !r.counts.every((n) => Number.isInteger(n) && n >= 0))
      throw new Error(`${p.district}/${r.name}: ${r.counts.length} counts for ${p.columns.length} columns, or not all counts`);
  if (p.rows.filter((r) => r.section === null).length !== 1) throw new Error(`${p.district}: expected one grand total row`);
  if (!p.rows.some((r) => r.section !== null)) throw new Error(`${p.district}: no voting centre sections`);
  const kinds = (k: Kind) => p.columns.filter((c) => c.kind === k).length;
  const [candidates, missorts] = [kinds("candidate"), kinds("missort")];
  if (p.count === "2cp" ? candidates !== 2 || missorts !== 1 : missorts !== 0)
    throw new Error(`${p.district}: ${candidates} candidates and ${missorts} miss-sort columns on a ${p.count} count`);
  return p;
}

const csvLine = (fields: (string | number | null)[]) =>
  fields.map((f) => { const s = String(f ?? ""); return /[",\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s; }).join(",") + "\n";
const csvFields = (line: string) => [...`,${line}`.matchAll(/,(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => m[1]?.replaceAll('""', '"') ?? m[2]);

/**
 * A parsed page as text, for versioned snapshots: column names, then "updated" and the affiliations, then one row per
 * page row, in page order. It's the page as published, before `repair`, so repair rules can be rerun over old snapshots.
 */
export const toCsv = (p: Parsed) =>
  csvLine(["section", "venue", ...p.columns.map((c) => c.name)]) +
  csvLine(["updated", p.updated, ...p.columns.map((c) => c.affiliation)]) +
  p.rows.map((r) => csvLine([r.section, r.name, ...r.counts])).join("");

export function fromCsv(district: string, csv: string, count: Count = "first"): Parsed {
  const [names, [, updated, ...affiliations] = [], ...rows] = csv.trimEnd().split("\n").map(csvFields);
  return validate({
    district,
    count,
    updated: updated || null,
    columns: names.slice(2).map((name, i) => ({ name, affiliation: affiliations[i] || null, kind: kindOf(name) })),
    rows: rows.map(([section, name, ...counts]) => ({ section: section || null, name, isTotal: isTotal(section || null, name), counts: counts.map((v) => v === "" ? NaN : Number(v)) })),
  });
}

/**
 * Matches page columns to nominated candidates and attaches each one's registered party.
 * The results pages split hyphenated names at the first hyphen and print the remainder in the party slot,
 * e.g. "MATTHEWS" / "WARD, Kathleen" or "McGRATH, Sue" / "Ellen"; the real party label is lost.
 * A 2CP page has only two of the nominated candidates.
 */
export function repair(p: Parsed, nominations: Nominations): Parsed {
  const noms = nominations[p.district];
  if (!noms) throw new Error(`${p.district}: no nominations`);
  const seen = new Set<string>();
  const columns = p.columns.map((c) => {
    if (c.kind !== "candidate") return c;
    const joined = c.affiliation && `${c.name}-${c.affiliation}`;
    const fixed = c.name in noms ? c : joined && joined in noms ? { ...c, name: joined, affiliation: null } : null;
    if (!fixed) throw new Error(`${p.district}: ${JSON.stringify(c.name)} / ${JSON.stringify(c.affiliation)} matches no nominated candidate`);
    if (seen.has(fixed.name)) throw new Error(`${p.district}: ${fixed.name} appears twice`);
    seen.add(fixed.name);
    return { ...fixed, rpp: noms[fixed.name] };
  });
  const missing = Object.keys(noms).filter((n) => !seen.has(n));
  if (missing.length && p.count !== "2cp") throw new Error(`${p.district}: nominated but not on the page: ${missing.join("; ")}`);
  return { ...p, columns };
}

const GREY = "#9e9e9e";

/** White or near-black text, whichever contrasts more with the colour (WCAG relative luminance). */
export function inkFor(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return (1.05) / (l + 0.05) >= (l + 0.05) / (0.0103 + 0.05) ? "#ffffff" : "#1a1a1a";
}

export function open(path = ":memory:") {
  const db = new Database(path, { create: true, strict: true });
  db.run("PRAGMA foreign_keys = ON");
  for (const t of ["", "tcp_"]) db.run(`
    CREATE TABLE IF NOT EXISTS ${t}districts (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE, source TEXT NOT NULL,
      updated TEXT, updated_utc TEXT, loaded_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ')));
    CREATE TABLE IF NOT EXISTS ${t}columns (district_id INTEGER NOT NULL REFERENCES ${t}districts ON DELETE CASCADE,
      pos INTEGER NOT NULL, name TEXT NOT NULL, affiliation TEXT, rpp TEXT,
      kind TEXT NOT NULL CHECK (kind IN ('candidate', 'missort', 'informal', 'total')), PRIMARY KEY (district_id, pos));
    CREATE TABLE IF NOT EXISTS ${t}venues (id INTEGER PRIMARY KEY,
      district_id INTEGER NOT NULL REFERENCES ${t}districts ON DELETE CASCADE,
      section TEXT, name TEXT NOT NULL, is_total INTEGER NOT NULL, UNIQUE (district_id, section, name));
    CREATE TABLE IF NOT EXISTS ${t}votes (venue_id INTEGER NOT NULL REFERENCES ${t}venues ON DELETE CASCADE,
      pos INTEGER NOT NULL, votes INTEGER NOT NULL, PRIMARY KEY (venue_id, pos));
  `);
  // Static reference data from seeds/party_colours.json; reloaded so edits to the seed take effect.
  db.run("DROP TABLE IF EXISTS party_colours");
  db.run("CREATE TABLE party_colours (rpp TEXT PRIMARY KEY, colour TEXT NOT NULL, ink TEXT NOT NULL)");
  const insColour = db.prepare("INSERT INTO party_colours VALUES (?, ?, ?)");
  for (const [rpp, colour] of Object.entries(partyColours)) if (colour) insColour.run(rpp, colour, inkFor(colour));
  // 2022 results (seeds/results_2022.json) for the centres that match one, and for each district: formal votes, and
  // votes per registered party (rpp) or independent (candidate, by 2026 ballot name).
  db.run(`DROP TABLE IF EXISTS prior_venues; DROP TABLE IF EXISTS prior_votes; DROP TABLE IF EXISTS prior_districts; DROP TABLE IF EXISTS prior_district_votes;
    CREATE TABLE prior_venues (district TEXT, venue TEXT, prior_venue TEXT, formal INTEGER, PRIMARY KEY (district, venue), UNIQUE (district, prior_venue));
    CREATE TABLE prior_votes (district TEXT, venue TEXT, rpp TEXT, candidate TEXT, votes INTEGER);
    CREATE TABLE prior_districts (district TEXT PRIMARY KEY, formal INTEGER);
    CREATE TABLE prior_district_votes (district TEXT, rpp TEXT, candidate TEXT, votes INTEGER)`);
  const insPriorVenue = db.prepare("INSERT INTO prior_venues VALUES (?, ?, ?, ?)");
  const insPriorVotes = db.prepare("INSERT INTO prior_votes VALUES (?, ?, ?, ?, ?)");
  const insPriorDistrict = db.prepare("INSERT INTO prior_districts VALUES (?, ?)");
  const insPriorDistrictVotes = db.prepare("INSERT INTO prior_district_votes VALUES (?, ?, ?, ?)");
  db.transaction(() => {
    for (const r of results2022.venues) insPriorVenue.run(...(r as [string, string, string, number]));
    for (const r of results2022.votes) insPriorVotes.run(...(r as [string, string, string | null, string | null, number]));
    for (const r of results2022.districts) insPriorDistrict.run(...(r as [string, number]));
    for (const r of results2022.district_votes) insPriorDistrictVotes.run(...(r as [string, string | null, string | null, number]));
  })();
  // Views are derived, so recreate them to pick up definition changes.
  db.run(`
    DROP VIEW IF EXISTS district_quality; DROP VIEW IF EXISTS unexpected_zeros;
    DROP VIEW IF EXISTS venue_counts; DROP VIEW IF EXISTS candidates; DROP VIEW IF EXISTS tcp_venue_counts; DROP VIEW IF EXISTS tcp_candidates;
    -- party: the page label, else the label other candidates of the same registered party carry (lost to split names).
    -- colour: Wikipedia's party colour; grey for independents and parties without one.
    CREATE VIEW candidates AS
      SELECT c.district_id, c.pos, c.name, c.rpp,
        COALESCE(c.affiliation, (SELECT MIN(o.affiliation) FROM columns o WHERE o.rpp = c.rpp), c.rpp) AS party,
        COALESCE(pc.colour, '${GREY}') AS colour, COALESCE(pc.ink, '${inkFor(GREY)}') AS ink
      FROM columns c LEFT JOIN party_colours pc ON pc.rpp = c.rpp WHERE c.kind = 'candidate';
    CREATE VIEW venue_counts AS
      SELECT v.id AS venue_id, v.district_id, v.section, v.name, v.is_total, t.votes AS total, i.votes AS informal, t.votes - i.votes AS formal
      FROM venues v
      JOIN columns ct ON ct.district_id = v.district_id AND ct.kind = 'total' JOIN votes t ON t.venue_id = v.id AND t.pos = ct.pos
      JOIN columns ci ON ci.district_id = v.district_id AND ci.kind = 'informal' JOIN votes i ON i.venue_id = v.id AND i.pos = ci.pos;
    -- A candidate on 0 at a booth where their district-wide share predicts 5+ votes (Poisson chance of 0 under 1%).
    CREATE VIEW unexpected_zeros AS
      SELECT c.district_id, c.name AS candidate, b.venue_id, b.name AS venue, b.formal,
        1.0 * gx.votes / g.formal * b.formal AS expected
      FROM candidates c
      JOIN venue_counts g ON g.district_id = c.district_id AND g.is_total AND g.section IS NULL
      JOIN votes gx ON gx.venue_id = g.venue_id AND gx.pos = c.pos
      JOIN venue_counts b ON b.district_id = c.district_id AND NOT b.is_total
      JOIN votes x ON x.venue_id = b.venue_id AND x.pos = c.pos
      WHERE x.votes = 0 AND g.formal > 0 AND 1.0 * gx.votes / g.formal * b.formal >= 5;
    -- Soft signals, not failures: all can legitimately happen, especially mid-count.
    CREATE VIEW district_quality AS
      SELECT d.name AS district, d.updated,
        (SELECT COUNT(*) FROM candidates c WHERE c.district_id = d.id) AS candidates,
        SUM(NOT vc.is_total) AS venues,
        SUM(NOT vc.is_total AND vc.total > 0) AS venues_reporting,
        SUM(NOT vc.is_total AND vc.total > 0 AND vc.formal = 0) AS venues_all_informal,
        MAX(CASE WHEN vc.is_total AND vc.section IS NULL THEN vc.total END) AS total_votes,
        MAX(CASE WHEN vc.is_total AND vc.section IS NULL THEN 1.0 * vc.informal / NULLIF(vc.total, 0) END) AS informal_rate,
        (SELECT COUNT(*) FROM candidates c
          JOIN venue_counts g ON g.district_id = c.district_id AND g.is_total AND g.section IS NULL
          JOIN votes x ON x.venue_id = g.venue_id AND x.pos = c.pos
          WHERE c.district_id = d.id AND x.votes = 0) AS zero_vote_candidates,
        (SELECT COUNT(*) FROM unexpected_zeros z WHERE z.district_id = d.id) AS unexpected_zeros
      FROM districts d JOIN venue_counts vc ON vc.district_id = d.id
      GROUP BY d.id;
  `);
  return db;
}

/** Replaces any previous load of the same district, unless its totals don't reconcile; then it throws and keeps the old load. */
export function load(db: Database, p: Parsed, source: string) {
  const t = prefix(p.count);
  db.transaction(() => {
    db.run(`DELETE FROM ${t}districts WHERE name = ?`, [p.district]);
    const { id } = db.query(`INSERT INTO ${t}districts (name, source, updated, updated_utc) VALUES (?, ?, ?, ?) RETURNING id`)
      .get(p.district, source, p.updated, p.updated && melbourneToUtc(p.updated)) as { id: number };
    const insCol = db.prepare(`INSERT INTO ${t}columns (district_id, pos, name, affiliation, rpp, kind) VALUES (?, ?, ?, ?, ?, ?)`);
    p.columns.forEach((c, pos) => insCol.run(id, pos, c.name, c.affiliation, c.rpp ?? null, c.kind));
    const insVenue = db.prepare(`INSERT INTO ${t}venues (district_id, section, name, is_total) VALUES (?, ?, ?, ?) RETURNING id`);
    const insVote = db.prepare(`INSERT INTO ${t}votes VALUES (?, ?, ?)`);
    for (const r of p.rows) {
      const { id: venue } = insVenue.get(id, r.section, r.name, r.isTotal ? 1 : 0) as { id: number };
      r.counts.forEach((n, pos) => insVote.run(venue, pos, n));
    }
    const mismatches = check(db, p.district, p.count);
    if (mismatches.length) throw Object.assign(new Error(`${p.district}: totals mismatch`), { mismatches });
  })();
}

/** Drops a district's load of one count, e.g. a 2CP the VEC has withdrawn. */
export const unload = (db: Database, district: string, count: Count) =>
  db.run(`DELETE FROM ${prefix(count)}districts WHERE name = ?`, [district]);

export type Mismatch = { check: "section" | "row"; scope: string; pos: number | null; expected: number; actual: number | null };

/** Cross-checks the page's own totals: venues vs section totals, section totals vs grand total, each row vs its total column. */
export function check(db: Database, district: string, count: Count = "first"): Mismatch[] {
  const t = prefix(count);
  return db.query(`
    WITH d AS (SELECT id FROM ${t}districts WHERE name = ?1),
    v AS (SELECT ${t}venues.*, pos, votes FROM ${t}venues JOIN ${t}votes ON venue_id = ${t}venues.id WHERE district_id = (SELECT id FROM d)),
    sums AS (
      SELECT section, pos, SUM(votes) AS n FROM v WHERE NOT is_total GROUP BY 1, 2
      UNION ALL SELECT '(all)', pos, SUM(votes) FROM v WHERE is_total AND section IS NOT NULL GROUP BY 2
    ),
    totals AS (SELECT COALESCE(section, '(all)') AS section, pos, votes AS n FROM v WHERE is_total)
    SELECT 'section' AS "check", t.section AS scope, t.pos, t.n AS expected, s.n AS actual
    FROM totals t LEFT JOIN sums s USING (section, pos) WHERE s.n IS NOT t.n
    UNION ALL
    SELECT 'row', v.name, NULL, MAX(CASE c.kind WHEN 'total' THEN votes END), SUM(CASE WHEN c.kind <> 'total' THEN votes END)
    FROM v JOIN ${t}columns c ON c.district_id = v.district_id AND c.pos = v.pos GROUP BY v.id
    HAVING MAX(CASE c.kind WHEN 'total' THEN votes END) IS NOT SUM(CASE WHEN c.kind <> 'total' THEN votes END)
  `).all(district) as Mismatch[];
}

/** Registered parties printed under more than one ballot label, which would make `candidates.party` ambiguous. */
export const ambiguousParties = (db: Database) =>
  db.query(`SELECT rpp, group_concat(DISTINCT affiliation) AS labels FROM columns
    WHERE rpp IS NOT NULL AND affiliation IS NOT NULL GROUP BY rpp HAVING COUNT(DISTINCT affiliation) > 1`).all() as { rpp: string; labels: string }[];
