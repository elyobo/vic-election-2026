import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import nominations from "./seeds/candidates.json";
import { check, districtUrl, fromCsv, toCsv, ambiguousParties, fetchText, inkFor, melbourneToUtc, repair, load, open, parse, validate, type Parsed } from "./vec";

// Frozen copy of the Richmond page as saved on 2026-11-29; the live page keeps changing.
const fixture = await Bun.file(`${import.meta.dir}/fixtures/richmond.htm`).text();

// Richmond's 2CP page as saved on 2026-12-03.
const fixture2cp = await Bun.file(`${import.meta.dir}/fixtures/richmond-2cp.htm`).text();

// Kew's pages once declared, saved 2026-12-11: they name the elected member and have no update time.
const declared = await Bun.file(`${import.meta.dir}/fixtures/kew-declared.htm`).text();
const declared2cp = await Bun.file(`${import.meta.dir}/fixtures/kew-declared-2cp.htm`).text();

// Grand total first and a section heading, as on the real pages.
const page = (head: string[], body: string[][], frame = [["Total first preference votes", ...head.map(() => "0")], ["Ordinary votes", ...head.map(() => "")]]) => `
  <h1>Testville District results by voting centre</h1><p>Last updated: Monday, 2 March 2026 17:04:00</p>
  <table><thead><tr><th><a></a></th>${head.map((h) => `<th><a>${h}</a></th>`).join("")}</tr></thead>
  <tbody>${[...frame, ...body].map(([name, ...v]) => `<tr><td>${name}</td>${v.map((x) => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

const venue = (p: Parsed, name: string) => p.rows.find((r) => r.name === name)!;

describe("parse (Richmond fixture)", () => {
  let p: Parsed;
  beforeAll(async () => { p = await parse(fixture); });

  test("district metadata", () => {
    expect(p.district).toBe("Richmond");
    expect(p.updated).toBe("2026-11-29T04:00:57");
  });

  test("columns as published, including the split Pead-Philipson name", () => {
    expect(p.columns.map((c) => c.kind)).toEqual([...Array(9).fill("candidate"), "informal", "total"]);
    expect(p.columns[3]).toEqual({ name: "MCKENZIE, Sarah", affiliation: "Australian Labor Party", kind: "candidate" });
    expect(p.columns[4].affiliation).toBeNull();
    expect(p.columns[6]).toEqual({ name: "PEAD", affiliation: "PHILIPSON, Jack", kind: "candidate" });
  });

  test("rows carry sections and counts; headings and percentages are dropped", () => {
    expect(venue(p, "Abbotsford")).toEqual({
      section: "Ordinary votes", name: "Abbotsford", isTotal: false, counts: [34, 81, 119, 128, 4, 4, 12, 313, 12, 46, 753],
    });
    expect(venue(p, "Total first preference votes")).toMatchObject({ section: null, isTotal: true });
    expect(venue(p, "Early votes total")).toMatchObject({ section: "Early voting centres", isTotal: true });
    expect(venue(p, "Postal votes")).toMatchObject({ section: "Declaration votes", isTotal: false });
    expect(p.rows.map((r) => r.name)).not.toContain("Ordinary votes");
    expect(p.rows.some((r) => r.name.startsWith("Percentage"))).toBe(false);
    expect(p.rows).toHaveLength(30);
  });
});

describe("2CP (Richmond fixture)", () => {
  test("parses as a 2CP page with a miss-sorts column", async () => {
    const p = await parse(fixture2cp);
    expect(p).toMatchObject({ district: "Richmond", count: "2cp", updated: "2026-12-03T11:30:11" });
    expect(p.columns.map((c) => [c.name, c.kind])).toEqual([
      ["MCKENZIE, Sarah", "candidate"], ["de VIETRI, Gabrielle", "candidate"],
      ["Miss-sorts", "missort"], ["Informal votes", "informal"], ["Total votes polled", "total"],
    ]);
    expect(venue(p, "Richmond - EVC 3").counts).toEqual([2204, 2650, 5, 282, 5141]);
  });

  test("2CP heading variants", async () => {
    for (const h1 of ["Bass 2CP by voting centre", "Bass District 2CP results by voting centre"])
      expect(await parse(fixture2cp.replace("<h1>Richmond 2CP results by voting centre", `<h1>${h1}`))).toMatchObject({ district: "Bass", count: "2cp" });
    await expect(parse(fixture2cp.replace("<h1>Richmond 2CP results", "<h1>Richmond results"))).rejects.toThrow(/not a district-by-voting-centre/);
  });

  test("repair matches the two candidates but still rejects one not nominated", async () => {
    const p = await parse(fixture2cp);
    expect(repair(p, nominations).columns.slice(0, 2).map((c) => c.rpp)).toEqual(["Australian Labor Party - Victorian Branch", "Australian Greens Victoria"]);
    expect(() => repair({ ...p, columns: [{ ...p.columns[0], name: "NOBODY, A" }, ...p.columns.slice(1)] }, nominations)).toThrow(/matches no nominated/);
  });

  test("a 2CP needs exactly two candidates and a miss-sorts column; first preferences have none", async () => {
    const p = await parse(fixture2cp);
    const without = (i: number): Parsed => ({ ...p, columns: p.columns.toSpliced(i, 1), rows: p.rows.map((r) => ({ ...r, counts: r.counts.toSpliced(i, 1) })) });
    expect(() => validate(without(0))).toThrow(/1 candidates and 1 miss-sort columns on a 2cp count/);
    expect(() => validate(without(2))).toThrow(/2 candidates and 0 miss-sort/);
    expect(() => validate({ ...p, count: "first" })).toThrow(/miss-sort columns on a first count/);
    expect(() => fromCsv("Richmond", toCsv(p))).toThrow(/on a first count/);
  });

  test("loads into the tcp_ tables beside first preferences, reconciling miss-sorts", async () => {
    const db = open();
    load(db, repair(await parse(fixture), nominations), "fixture");
    load(db, repair(await parse(fixture2cp), nominations), "fixture");
    expect(db.query("SELECT COUNT(*) AS n FROM candidates").get()).toEqual({ n: 9 });
    db.run("UPDATE tcp_votes SET votes = votes + 1 WHERE pos = 2 AND venue_id = (SELECT id FROM tcp_venues WHERE name = 'Richmond - EVC 3')");
    expect(check(db, "Richmond", "2cp").map((m) => m.scope).sort()).toEqual(["Early voting centres", "Richmond - EVC 3"]);
    expect(check(db, "Richmond")).toEqual([]);
  });

  test("tcp_results source: first preference party labels and shares of the two candidates' votes", async () => {
    const db = open();
    load(db, repair(await parse(fixture), nominations), "fixture");
    load(db, repair(await parse(fixture2cp), nominations), "fixture");
    const sql = await Bun.file(`${import.meta.dir}/evidence/sources/vec/tcp_results.sql`).text();
    // The 2CP page's own label is ignored, so a party has one label across both counts.
    db.run("UPDATE tcp_columns SET affiliation = 'Greens (2CP page)' WHERE name = 'de VIETRI, Gabrielle'");
    expect(db.query(`SELECT candidate, party, slug, votes, tcp_votes, round(share, 4) AS share FROM (${sql}) WHERE section IS NULL ORDER BY votes`).all()).toEqual([
      { candidate: "MCKENZIE, Sarah", party: "Australian Labor Party", slug: "richmond", votes: 14282, tcp_votes: 35489, share: 0.4024 },
      { candidate: "de VIETRI, Gabrielle", party: "The Greens", slug: "richmond", votes: 21207, tcp_votes: 35489, share: 0.5976 },
    ]);
    // Centre rows and the district total; section subtotals left out.
    expect(db.query(`SELECT count(*) AS n FROM (${sql}) WHERE venue LIKE '% total'`).get()).toEqual({ n: 0 });
    db.run("UPDATE tcp_votes SET votes = 0 WHERE venue_id = (SELECT id FROM tcp_venues WHERE name = 'Abbotsford')");
    expect(db.query(`SELECT share FROM (${sql}) WHERE venue = 'Abbotsford'`).all()).toEqual([{ share: null }, { share: null }]);
  });

  test("freshness source covers both counts", async () => {
    const db = open();
    load(db, repair(await parse(fixture), nominations), "data/Richmond.csv");
    load(db, repair(await parse(fixture2cp), nominations), "https://vec/2cp");
    const sql = await Bun.file(`${import.meta.dir}/evidence/sources/vec/freshness.sql`).text();
    const f = db.query(sql).get() as Record<string, unknown>;
    expect(f).toMatchObject({
      results_updated: "2026-12-03T00:30:11Z", oldest_district_update: "2026-11-28T17:00:57Z", oldest_tcp_update: "2026-12-03T00:30:11Z",
      districts: 1, tcp_districts: 1,
    });
    // Only the 2CP page was fetched from the VEC; the first preferences came from a snapshot.
    expect(f.checked).toBe(db.query("SELECT loaded_at FROM tcp_districts").get()!.loaded_at);
  });

  test("survives the CSV round trip", async () => {
    const p = await parse(fixture2cp);
    expect(fromCsv(p.district, toCsv(p), "2cp")).toEqual(p);
  });
});

describe("declared district (Kew fixtures)", () => {
  test("parses both counts with no update time", async () => {
    expect(await parse(declared)).toMatchObject({ district: "Kew", count: "first", updated: null });
    expect(await parse(declared2cp)).toMatchObject({ district: "Kew", count: "2cp", updated: null });
  });

  test("an elected member marks it declared, in any case, even with an update time", async () => {
    const both = declared.replace("<h2>Elected member</h2>", "<p>Last updated: Monday, 2 March 2026 17:04:00</p><h2>ELECTED MEMBER</h2>");
    expect(both).not.toBe(declared);
    expect((await parse(both)).updated).toBeNull();
  });

  test("a page with neither an update time nor an elected member is rejected", () =>
    expect(parse(declared.replace(/<h2>Elected member<\/h2>/, "<h2>Elected</h2>"))).rejects.toThrow('no "Last updated" time'));

  test("survives the CSV round trip", async () => {
    const p = await parse(declared);
    expect(fromCsv(p.district, toCsv(p))).toEqual(p);
  });

  test("loads with no update time; freshness and quality count it as declared, not updated", async () => {
    const db = open();
    load(db, repair(await parse(declared), nominations), "fixture");
    load(db, repair(await parse(declared2cp), nominations), "fixture");
    expect(db.query("SELECT updated, updated_utc FROM districts").get()).toEqual({ updated: null, updated_utc: null });
    const freshness = await Bun.file(`${import.meta.dir}/evidence/sources/vec/freshness.sql`).text();
    // Every district declared: no update times, and no districts still being updated.
    expect(db.query(freshness).get()).toMatchObject({
      results_updated: null, oldest_district_update: null, oldest_tcp_update: null, districts: 0, tcp_districts: 0, declared: 1,
    });
    load(db, repair(await parse(fixture), nominations), "fixture");
    expect(db.query(freshness).get()).toMatchObject({
      results_updated: "2026-11-28T17:00:57Z", oldest_district_update: "2026-11-28T17:00:57Z", oldest_tcp_update: null,
      districts: 1, tcp_districts: 0, declared: 1,
    });
    const quality = await Bun.file(`${import.meta.dir}/evidence/sources/vec/district_quality.sql`).text();
    expect(db.query(`SELECT district, updated, declared FROM (${quality}) ORDER BY district`).all()).toEqual([
      { district: "Kew", updated: "declared", declared: 1 },
      { district: "Richmond", updated: "29/11 04:00", declared: 0 },
    ]);
  });
});

describe("CSV snapshots", () => {
  test("a parsed page survives the round trip", async () => {
    const p = await parse(fixture);
    expect(fromCsv(p.district, toCsv(p))).toEqual(p);
  });

  test("quotes commas, quotes and empty cells", () => {
    const p: Parsed = {
      district: "X", count: "first", updated: "2026-11-29T09:05:11",
      columns: [{ name: "O'BRIEN, Pat", affiliation: 'The "Quoted" Party', kind: "candidate" }, { name: "Total votes polled", affiliation: null, kind: "total" }],
      rows: [{ section: "Ordinary votes", name: "Hall, Main", isTotal: false, counts: [1, 1] }, { section: null, name: "Grand total", isTotal: true, counts: [1, 1] }],
    };
    expect(fromCsv("X", toCsv(p))).toEqual(p);
  });
});

describe("parse errors", () => {
  test("rejects a page that isn't a district-by-voting-centre page", () =>
    expect(parse("<h1>Something else</h1>")).rejects.toThrow("not a district-by-voting-centre page"));

  test("rejects a row with the wrong number of cells", () =>
    expect(parse(page(["A, B", "Informal votes", "Total votes polled"], [["X", "1", "2"]]))).rejects.toThrow("2 cells, expected 3"));

  test("rejects a non-numeric count", () =>
    expect(parse(page(["A, B", "Informal votes", "Total votes polled"], [["X", "1", "n/a", "3"]]))).rejects.toThrow("not a count"));

  test("heading capitalisation varies between district pages", async () => {
    const html = page(["A, B", "Informal votes", "Total votes polled"], [["X", "1", "0", "1"]]);
    for (const h1 of ["Bass District Results by voting centre", "Benambra district results by voting centre"])
      expect((await parse(html.replace("Testville District results by voting centre", h1))).district).toBe(h1.split(" ")[0]);
  });

  test("decodes HTML entities", async () => {
    const p = await parse(page(["O&#39;BRIEN, Danny", "GILBERT, Genevi&#232;ve", "A &amp; B", "Informal votes", "Total votes polled"], [["X", "0", "0", "0", "0", "0"]]));
    expect(p.columns.slice(0, 3).map((c) => c.name)).toEqual(["O'BRIEN, Danny", "GILBERT, Geneviève", "A & B"]);
  });

  test("parses thousands separators", async () => {
    const p = await parse(page(["A, B", "Informal votes", "Total votes polled"], [["X", "1,234", "0", "1,234"]]));
    expect(p.district).toBe("Testville");
    expect(p.updated).toBe("2026-03-02T17:04:00");
    expect(venue(p, "X").counts).toEqual([1234, 0, 1234]);
  });

  const head = ["A, B", "Informal votes", "Total votes polled"];
  test("rejects a table that parses to no rows", () =>
    expect(parse(page(head, [], []))).rejects.toThrow("expected one grand total row"));

  test("rejects a page with no voting centre sections", () =>
    expect(parse(page(head, [], [["Total first preference votes", "0", "0", "0"]]))).rejects.toThrow("no voting centre sections"));

  test("rejects a page with no update time", () =>
    expect(parse(page(head, [["X", "1", "0", "1"]]).replace(/<p>Last updated.*?<\/p>/, ""))).rejects.toThrow('no "Last updated" time'));

  test("Richmond fixture with its table body removed is rejected", () =>
    expect(parse(fixture.replace(/<tbody>[\s\S]*<\/tbody>/, ""))).rejects.toThrow("expected one grand total row"));
});

describe("load + check", () => {
  test("fixture loads and its totals reconcile", async () => {
    const db = open();
    load(db, await parse(fixture), "fixture");
    expect(check(db, "Richmond")).toEqual([]);
    expect(db.query("SELECT COUNT(*) AS n FROM votes").get()).toEqual({ n: 30 * 11 });
  });

  const mismatches = (db: ReturnType<typeof open>, p: Parsed) => {
    try { load(db, p, "fixture"); } catch (e) { return (e as { mismatches: ReturnType<typeof check> }).mismatches; }
    throw new Error("load accepted totals that don't reconcile");
  };

  test("a tampered booth count is caught at row and section level", async () => {
    const p = await parse(fixture);
    venue(p, "Abbotsford").counts[0] += 1;
    const bad = mismatches(open(), p);
    expect(bad).toContainEqual({ check: "row", scope: "Abbotsford", pos: null, expected: 753, actual: 754 });
    expect(bad).toContainEqual({ check: "section", scope: "Ordinary votes", pos: 0, expected: 510, actual: 511 });
    expect(bad).toHaveLength(2);
  });

  test("a tampered section total is caught against the grand total", async () => {
    const p = await parse(fixture);
    venue(p, "Declaration votes total").counts[1] -= 1;
    expect(mismatches(open(), p).map((m) => [m.check, m.scope, m.pos])).toEqual(
      expect.arrayContaining([["section", "Declaration votes", 1], ["section", "(all)", 1], ["row", "Declaration votes total", null]]));
  });

  test("a load that doesn't reconcile keeps the previous load", async () => {
    const good = await parse(fixture);
    const bad = structuredClone(good);
    venue(bad, "Abbotsford").counts[0] += 1;
    const db = open();
    load(db, good, "good");
    expect(mismatches(db, bad)).not.toHaveLength(0);
    expect(db.query("SELECT source FROM districts").all()).toEqual([{ source: "good" }]);
    expect(check(db, "Richmond")).toEqual([]);
  });

  test("reloading a district replaces it; other districts are untouched", async () => {
    const richmond = await parse(fixture);
    const other: Parsed = { ...richmond, district: "Elsewhere" };
    const db = open();
    load(db, richmond, "a");
    load(db, other, "b");
    const a = venue(richmond, "Abbotsford");
    const smaller = [{ ...a, section: null, name: "Total first preference votes", isTotal: true }, a, { ...a, name: "Ordinary votes total", isTotal: true }];
    load(db, { ...richmond, rows: smaller }, "c");
    const counts = db.query(`
      SELECT d.name, d.source, COUNT(DISTINCT v.id) AS venues, COUNT(*) AS votes, (SELECT COUNT(*) FROM columns WHERE district_id = d.id) AS cols
      FROM districts d JOIN venues v ON v.district_id = d.id JOIN votes ON venue_id = v.id GROUP BY d.id ORDER BY d.name`).all();
    expect(counts).toEqual([
      { name: "Elsewhere", source: "b", venues: 30, votes: 330, cols: 11 },
      { name: "Richmond", source: "c", venues: 3, votes: 33, cols: 11 },
    ]);
    expect(check(db, "Elsewhere")).toEqual([]);
    // No orphans left behind by the replaced load.
    expect(db.query("SELECT (SELECT COUNT(*) FROM venues) AS venues, (SELECT COUNT(*) FROM votes) AS votes, (SELECT COUNT(*) FROM columns) AS cols").get())
      .toEqual({ venues: 33, votes: 363, cols: 22 });
  });
});

test("districtUrl gives the 2CP page", () => {
  expect(districtUrl("Box Hill", "2cp")).toEndWith("/Box-Hill-District-results/Box-Hill-2CP-results-by-voting-centre");
});

test("districtUrl hyphenates multi-word names", () => {
  expect(districtUrl("Box Hill")).toBe(
    "https://www.vec.vic.gov.au/results/2026-results/district-election-page/results-by-district/Box-Hill-District-results/Box-Hill-District-results-by-voting-centre");
});

describe("fetchText retries", () => {
  // Each path replays its scripted responses in order, then repeats the last.
  const script: Record<string, Array<[number, Record<string, string>?]>> = {
    "/flaky": [[503], [429], [200]],
    "/slow-down": [[429, { "retry-after": "1" }], [200]],
    "/missing": [[404], [200]],
    "/down": [[500]],
    "/stalled": [[0], [200]],
    "/go-away": [[429, { "retry-after": "3600" }], [200]],
  };
  const hits: Record<string, number> = {};
  let server: ReturnType<typeof Bun.serve>;
  beforeAll(() => {
    server = Bun.serve({
      port: 0,
      fetch(req) {
        const path = new URL(req.url).pathname;
        const n = (hits[path] = (hits[path] ?? 0) + 1);
        const steps = script[path];
        const [status, headers] = steps[Math.min(n, steps.length) - 1];
        if (status === 0) return new Promise<Response>(() => {});
        return new Response(status === 200 ? "ok" : "no", { status, headers });
      },
    });
  });
  afterAll(() => server.stop(true));
  const opts = { attempts: 3, baseDelayMs: 1 };

  test("retries 5xx and 429 until success", async () => {
    expect(await fetchText(`${server.url}flaky`, opts)).toBe("ok");
    expect(hits["/flaky"]).toBe(3);
  });

  test("retries the VEC's 999", async () => {
    // Bun.serve can't send a 999, so write the response by hand.
    let n = 0;
    const raw = Bun.listen({ hostname: "127.0.0.1", port: 0, socket: { data(sock) {
      const [status, body] = n++ ? ["200 OK", "ok"] : ["999 Request denied", "no"];
      sock.end(`HTTP/1.1 ${status}\r\ncontent-length: ${body.length}\r\nconnection: close\r\n\r\n${body}`);
    } } });
    try {
      expect(await fetchText(`http://127.0.0.1:${raw.port}/`, opts)).toBe("ok");
      expect(n).toBe(2);
    } finally { raw.stop(true); }
  });

  test("waits as long as Retry-After asks", async () => {
    const started = performance.now();
    expect(await fetchText(`${server.url}slow-down`, opts)).toBe("ok");
    expect(performance.now() - started).toBeGreaterThanOrEqual(950);
  });

  test("caps Retry-After", async () => {
    const started = performance.now();
    expect(await fetchText(`${server.url}go-away`, { ...opts, maxRetryAfterS: 1 })).toBe("ok");
    expect(performance.now() - started).toBeLessThan(2000);
  });

  test("times out a stalled request and retries it", async () => {
    expect(await fetchText(`${server.url}stalled`, { ...opts, timeoutMs: 100 })).toBe("ok");
    expect(hits["/stalled"]).toBe(2);
  });

  test("does not retry other 4xx", async () => {
    await expect(fetchText(`${server.url}missing`, opts)).rejects.toThrow("HTTP 404");
    expect(hits["/missing"]).toBe(1);
  });

  test("gives up after the attempt limit", async () => {
    await expect(fetchText(`${server.url}down`, opts)).rejects.toThrow("HTTP 500");
    expect(hits["/down"]).toBe(3);
  });

  test("retries network errors", async () => {
    const dead = Bun.serve({ port: 0, fetch: () => new Response() });
    const url = `${dead.url}x`;
    dead.stop(true);
    const started = performance.now();
    await expect(fetchText(url, { attempts: 5, baseDelayMs: 20 })).rejects.toThrow();
    // Doubling backoff with ±50% jitter waits at least 10+20+40+80ms; a flat 20ms backoff waits at most 4×30ms.
    expect(performance.now() - started).toBeGreaterThanOrEqual(150);
  });
});

describe("repair", () => {
  const cand = (name: string, affiliation: string | null) => ({ name, affiliation, kind: "candidate" as const });
  const parsed = (columns: ReturnType<typeof cand>[]): Parsed =>
    ({ district: "Testville", updated: null, rows: [], columns: [...columns, { name: "Informal votes", affiliation: null, kind: "informal" }] });
  const noms = { Testville: { "SMITH, Jo": "Some Party", "MATTHEWS-WARD, Kathleen": "Labor Inc", "McGRATH, Sue-Ellen": null } };

  test("rejoins names split at a hyphen in either the surname or given name, and attaches registered parties", () => {
    const r = repair(parsed([cand("SMITH, Jo", "Some"), cand("MATTHEWS", "WARD, Kathleen"), cand("McGRATH, Sue", "Ellen")]), noms);
    expect(r.columns.map(({ name, affiliation, rpp }) => [name, affiliation, rpp])).toEqual([
      ["SMITH, Jo", "Some", "Some Party"],
      ["MATTHEWS-WARD, Kathleen", null, "Labor Inc"],
      ["McGRATH, Sue-Ellen", null, null],
      ["Informal votes", null, undefined],
    ]);
  });

  test("rejects a candidate that matches no nomination", () => {
    expect(() => repair(parsed([cand("SMITH, Jo", null), cand("MATTHEWS-WARD, Kathleen", null), cand("NOBODY, Al", null)]), noms))
      .toThrow('"NOBODY, Al" / null matches no nominated candidate');
  });

  test("rejects a nomination missing from the page", () => {
    expect(() => repair(parsed([cand("SMITH, Jo", null), cand("MATTHEWS-WARD, Kathleen", null)]), noms)).toThrow("nominated but not on the page: McGRATH, Sue-Ellen");
  });

  test("rejects a candidate appearing twice", () => {
    expect(() => repair(parsed([cand("SMITH, Jo", null), cand("SMITH, Jo", null), cand("McGRATH, Sue-Ellen", null)]), noms)).toThrow("SMITH, Jo appears twice");
  });

  test("rejects a district with no nominations", () => {
    expect(() => repair(parsed([]), {})).toThrow("Testville: no nominations");
  });

  test("Richmond fixture: Pead-Philipson repaired; party label derived via the candidates view", async () => {
    const r = repair(await parse(fixture), nominations);
    expect(r.columns[6]).toMatchObject({ name: "PEAD-PHILIPSON, Jack", affiliation: null, rpp: "Australian Democrats" });
    const db = open();
    load(db, r, "fixture");
    // A second district carrying the party's ballot label supplies it.
    load(db, { ...r, district: "Elsewhere", columns: r.columns.map((c, i) => (i === 6 ? { ...c, affiliation: "Democrats" } : c)) }, "x");
    const party = (name: string) => (db.query("SELECT party FROM candidates JOIN districts d ON d.id = district_id WHERE d.name = 'Richmond' AND candidates.name = ?").get(name) as { party: string | null }).party;
    expect(party("PEAD-PHILIPSON, Jack")).toBe("Democrats");
    expect(party("de VIETRI, Gabrielle")).toBe("The Greens");
    expect(party("MEYER, David")).toBeNull();
    expect(ambiguousParties(db)).toEqual([]);
  });

  test("results source joins 2022 votes by registered party at the matched centre", async () => {
    const db = open();
    load(db, repair(await parse(fixture), nominations), "fixture");
    const sql = await Bun.file(`${import.meta.dir}/evidence/sources/vec/results.sql`).text();
    const row = (venue: string, party: string) =>
      db.query(`SELECT prior_venue, prior_formal, prior_votes FROM (${sql}) WHERE venue = ? AND party = ?`).get(venue, party);
    // 2026 Richmond East is in 2022 Richmond's building; 2026 Richmond moved.
    expect(row("Richmond East", "The Greens")).toEqual({ prior_venue: "Richmond", prior_formal: 1371, prior_votes: 448 });
    expect(row("Richmond", "The Greens")).toEqual({ prior_venue: null, prior_formal: null, prior_votes: null });
    expect(row("Absent votes", "Liberal")).toEqual({ prior_venue: "Absent", prior_formal: 2555, prior_votes: 472 });
    // One Nation didn't stand in Richmond in 2022.
    expect(row("Richmond East", "One Nation Victoria")).toEqual({ prior_venue: "Richmond", prior_formal: 1371, prior_votes: null });
    // Independents join by name; one candidate per centre either way.
    db.run("INSERT INTO prior_votes VALUES ('Richmond', 'Richmond East', NULL, 'MAYNARD, Christine', 7)");
    const candidate = (name: string) =>
      db.query(`SELECT prior_votes FROM (${sql}) WHERE venue = 'Richmond East' AND candidate = ?`).get(name);
    expect(candidate("MAYNARD, Christine")).toEqual({ prior_votes: 7 });
    expect(candidate("MEYER, David")).toEqual({ prior_votes: null });
    expect(db.query(`SELECT count(*) = count(DISTINCT venue || candidate) AS ok FROM (${sql})`).get()).toEqual({ ok: 1 });
  });

  test("district_results source reads the district totals and joins 2022 district votes", async () => {
    const db = open();
    load(db, repair(await parse(fixture), nominations), "fixture");
    const sql = await Bun.file(`${import.meta.dir}/evidence/sources/vec/district_results.sql`).text();
    const row = (where: string, arg: string) => db.query(`SELECT votes, formal, venues_reporting, venues, prior_formal, prior_votes FROM (${sql}) WHERE ${where} = ?`).get(arg);
    const { reporting, venues } = db.query(`SELECT count(*) FILTER (WHERE total > 0) AS reporting, count(*) AS venues FROM venue_counts WHERE NOT is_total`).get() as Record<string, number>;
    const greens = db.query(`SELECT x.votes, g.formal FROM venue_counts g JOIN candidates c ON c.district_id = g.district_id
      JOIN votes x ON x.venue_id = g.venue_id AND x.pos = c.pos WHERE g.is_total AND g.section IS NULL AND c.party = 'The Greens'`).get() as Record<string, number>;
    expect(row("party", "The Greens")).toEqual({ ...greens, venues_reporting: reporting, venues, prior_formal: 39731, prior_votes: 13771 });
    expect(row("party", "One Nation Victoria")).toMatchObject({ prior_formal: 39731, prior_votes: null });
    db.run("INSERT INTO prior_district_votes VALUES ('Richmond', NULL, 'MAYNARD, Christine', 7)");
    expect(row("candidate", "MAYNARD, Christine")).toMatchObject({ prior_votes: 7 });
    expect(row("candidate", "MEYER, David")).toMatchObject({ prior_votes: null });
    expect(db.query(`SELECT count(*) = count(DISTINCT district || candidate) AS ok, count(*) AS n FROM (${sql})`).get())
      .toEqual({ ok: 1, n: (db.query("SELECT count(*) AS n FROM candidates").get() as { n: number }).n });
  });

  test("ambiguousParties flags a registered party printed under two labels", async () => {
    const r = repair(await parse(fixture), nominations);
    const db = open();
    load(db, r, "fixture");
    load(db, { ...r, district: "Elsewhere", columns: r.columns.map((c) => (c.rpp === "Australian Greens Victoria" ? { ...c, affiliation: "Greens" } : c)) }, "x");
    expect(ambiguousParties(db)).toEqual([{ rpp: "Australian Greens Victoria", labels: expect.stringMatching(/^(Greens,The Greens|The Greens,Greens)$/) }]);
  });
});

describe("quality views", () => {
  const quality = (db: ReturnType<typeof open>) => db.query("SELECT * FROM district_quality").get() as Record<string, number>;

  test("Richmond fixture metrics", async () => {
    const db = open();
    load(db, repair(await parse(fixture), nominations), "fixture");
    expect(quality(db)).toMatchObject({
      district: "Richmond", candidates: 9, venues: 26, venues_reporting: 19, venues_all_informal: 0,
      total_votes: 26830, zero_vote_candidates: 0, unexpected_zeros: 1, // Maynard: 0 at Clifton Hill, ~5.1 expected
    });
    expect(quality(db).informal_rate).toBeCloseTo(1185 / 26830, 6);
  });

  test("flags a candidate on zero at a booth where their share predicts 5+ votes, and zero-vote candidates", async () => {
    const p = repair(await parse(fixture), nominations);
    const greens = p.columns.findIndex((c) => c.name === "de VIETRI, Gabrielle");
    const meyer = p.columns.findIndex((c) => c.name === "MEYER, David");
    // Move de Vietri's 313 Abbotsford votes to Rindfleish, in the booth and its subtotals, so the page totals still reconcile.
    for (const r of p.rows.filter((r) => ["Abbotsford", "Ordinary votes total", "Total first preference votes"].includes(r.name))) {
      r.counts[greens] -= 313; r.counts[0] += 313;
    }
    for (const r of p.rows) { r.counts[0] += r.counts[meyer]; r.counts[meyer] = 0; } // Meyer: 0 everywhere
    const db = open();
    load(db, p, "fixture");
    expect(check(db, "Richmond")).toEqual([]);
    expect(quality(db)).toMatchObject({ zero_vote_candidates: 1, unexpected_zeros: 2 });
    expect(db.query("SELECT candidate, venue FROM unexpected_zeros ORDER BY 1").all()).toEqual([
      { candidate: "MAYNARD, Christine", venue: "Clifton Hill" },
      { candidate: "de VIETRI, Gabrielle", venue: "Abbotsford" },
    ]);
  });

  test("counts venues reporting only informal votes", async () => {
    const p = repair(await parse(fixture), nominations);
    const informal = p.columns.findIndex((c) => c.kind === "informal");
    const v = venue(p, "Carlton Central");
    const was = v.counts;
    v.counts = v.counts.map((n, i) => (i === informal ? v.counts.at(-1)! : p.columns[i].kind === "total" ? n : 0));
    // Carry the change into the subtotals so the page totals still reconcile.
    for (const t of p.rows.filter((r) => r.isTotal && (r.section === null || r.section === v.section)))
      t.counts = t.counts.map((n, i) => n + v.counts[i] - was[i]);
    const db = open();
    load(db, p, "fixture");
    expect(quality(db).venues_all_informal).toBe(1);
  });
});

describe("party colours", () => {
  test("text colour contrasts with the fill", () => {
    expect(inkFor("#1c4f9c")).toBe("#ffffff"); // Liberal blue
    expect(inkFor("#000000")).toBe("#ffffff");
    expect(inkFor("#ffcd00")).toBe("#1a1a1a"); // Democrats yellow
    expect(inkFor("#f36c21")).toBe("#1a1a1a"); // One Nation orange
  });

  test("candidates carry their registered party's colour; independents are grey", async () => {
    const db = open();
    load(db, repair(await parse(fixture), nominations), "fixture");
    const colour = (name: string) => db.query("SELECT colour, ink FROM candidates WHERE name = ?").get(name);
    expect(colour("de VIETRI, Gabrielle")).toEqual({ colour: "#10c25b", ink: "#1a1a1a" });
    expect(colour("APONSO, Charles")).toEqual({ colour: "#1c4f9c", ink: "#ffffff" });
    expect(colour("MEYER, David")).toEqual({ colour: "#9e9e9e", ink: "#1a1a1a" });
  });
});

test("melbourneToUtc follows Melbourne daylight saving", () => {
  expect(melbourneToUtc("2026-11-29T09:30:11")).toBe("2026-11-28T22:30:11Z"); // AEDT, UTC+11
  expect(melbourneToUtc("2026-07-01T12:00:00")).toBe("2026-07-01T02:00:00Z"); // AEST, UTC+10
  expect(melbourneToUtc("2026-04-05T01:30:00")).toBe("2026-04-04T14:30:00Z"); // before 3am AEDT ends
  expect(melbourneToUtc("2026-04-05T03:30:00")).toBe("2026-04-04T17:30:00Z"); // after
});

test("load stores the published time and its UTC equivalent", async () => {
  const db = open();
  load(db, repair(await parse(fixture), nominations), "fixture");
  expect(db.query("SELECT updated, updated_utc FROM districts").get()).toEqual({ updated: "2026-11-29T04:00:57", updated_utc: "2026-11-28T17:00:57Z" });
});

describe("extract.ts fallback", () => {
  let page: string | null = fixture;
  let page2cp: string | null = null; // null: 404
  let starts: number[] = [];
  const server = Bun.serve({ port: 0, fetch: (req) => {
    starts.push(Date.now());
    const body = req.url.includes("-2CP-") ? page2cp : page;
    return body === null ? new Response("gone", { status: 404 }) : new Response(body);
  } });
  const cwd = `${Bun.env.TMPDIR ?? "/tmp"}/extract-${process.pid}`;
  // Async: spawnSync would block the server in this process.
  const run = async (interval = "0", district = "Richmond") => {
    const p = Bun.spawn(["bun", `${import.meta.dir}/extract.ts`, district], {
      cwd, env: { ...Bun.env, VEC_BASE: server.url.href.replace(/\/$/, ""), DB: ":memory:", VEC_INTERVAL_MS: interval }, stderr: "pipe", stdout: "pipe",
    });
    return { code: await p.exited, err: await new Response(p.stderr).text(), out: await new Response(p.stdout).text() };
  };
  beforeAll(async () => { await Bun.$`rm -rf ${cwd} && mkdir -p ${cwd}`; });
  afterAll(async () => { server.stop(); await Bun.$`rm -rf ${cwd}`; });

  test("a broken page with no snapshot is missing", async () => {
    page = "<h1>Richmond district results by voting centre</h1>";
    expect(await run()).toMatchObject({ code: 2, err: expect.stringContaining("missing: Richmond") });
    expect(await Bun.file(`${cwd}/failed/Richmond.htm`).text()).toBe(page);
  });

  test("a good page loads and is snapshotted", async () => {
    page = fixture;
    expect((await run()).code).toBe(0);
    expect(fromCsv("Richmond", await Bun.file(`${cwd}/data/Richmond.csv`).text())).toEqual(await parse(fixture));
  });

  test("a broken page keeps the snapshot", async () => {
    page = "<h1>Richmond district results by voting centre</h1>";
    expect(await run()).toMatchObject({ code: 3, err: expect.stringContaining("kept the snapshot: Richmond") });
  });

  test("another district's page at this URL keeps the snapshot", async () => {
    page = fixture.replace("<h1>Richmond", "<h1>Kew");
    expect(await run()).toMatchObject({ code: 3, err: expect.stringContaining("page is for Kew") });
  });

  test("a 2CP page is loaded and snapshotted beside the first preferences", async () => {
    page = fixture;
    page2cp = fixture2cp;
    expect(await run()).toMatchObject({ code: 0 });
    expect(fromCsv("Richmond", await Bun.file(`${cwd}/data/2cp/Richmond.csv`).text(), "2cp")).toEqual(await parse(fixture2cp));
  });

  test("a broken 2CP page keeps its snapshot", async () => {
    page2cp = fixture;
    expect(await run()).toMatchObject({ code: 3, err: expect.stringContaining("kept the snapshot: Richmond (2CP)") });
    expect(await Bun.file(`${cwd}/failed/2cp/Richmond.htm`).exists()).toBe(true);
  });

  test("a withdrawn 2CP page drops its snapshot", async () => {
    page2cp = null;
    expect(await run()).toMatchObject({ code: 0, out: expect.stringContaining("Richmond (2CP): withdrawn"), err: expect.not.stringContaining("kept the snapshot") });
    expect(await Bun.file(`${cwd}/data/2cp/Richmond.csv`).exists()).toBe(false);
  });

  test("a first preference page that 404s still fails", async () => {
    page = null;
    expect(await run()).toMatchObject({ code: 3, err: expect.stringContaining("HTTP 404") });
    page = fixture;
  });

  test("a declared district loads and is snapshotted with no update time", async () => {
    [page, page2cp] = [declared, declared2cp];
    expect(await run("0", "Kew")).toMatchObject({ code: 0, out: expect.stringContaining("Kew: 12 columns, 33 rows, declared") });
    expect(fromCsv("Kew", await Bun.file(`${cwd}/data/Kew.csv`).text())).toEqual(await parse(declared));
    [page, page2cp] = ["junk", "junk"];
    expect(await run("0", "Kew")).toMatchObject({ code: 3, out: expect.stringContaining("1 districts loaded, 1 with 2CP") });
    [page, page2cp] = [fixture, null];
  });

  test("requests are paced", async () => {
    starts = [];
    await run("300");
    expect(starts).toHaveLength(2);
    expect(starts[1] - starts[0]).toBeGreaterThanOrEqual(290);
  });

  test("a truncated snapshot is rejected", async () => {
    const csv = await Bun.file(`${cwd}/data/Richmond.csv`).text();
    await Bun.write(`${cwd}/data/Richmond.csv`, csv.split("\n").filter((l) => !l.startsWith(",Total first")).join("\n"));
    page = "junk";
    expect(await run()).toMatchObject({ code: 2, err: expect.stringContaining("snapshot not loaded") });
  });
});
