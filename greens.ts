// Usage: bun greens.ts [district=Richmond] [out=greens.html]   (DB=results.sqlite by default)
import { Database } from "bun:sqlite";

const [district = "Richmond", out = "greens.html"] = Bun.argv.slice(2);
const db = new Database(Bun.env.DB ?? "results.sqlite", { readonly: true, strict: true });

const cand = db.query(`
  SELECT d.id, c.pos, c.name FROM districts d JOIN candidates c ON c.district_id = d.id
  WHERE d.name = ? AND c.party = 'The Greens'`).get(district) as { id: number; pos: number; name: string } | null;
if (!cand) throw new Error(`no Greens candidate loaded for ${district}`);
const pos = (kind: string) => `(SELECT pos FROM columns WHERE district_id = $id AND kind = '${kind}')`;

type Row = { section: string; name: string; greens: number; formal: number; pct: number };
const rows = db.query(`
  SELECT v.section, v.name, g.votes AS greens, t.votes - i.votes AS formal,
    100.0 * g.votes / (t.votes - i.votes) AS pct
  FROM venues v
  JOIN votes g ON g.venue_id = v.id AND g.pos = $pos
  JOIN votes i ON i.venue_id = v.id AND i.pos = ${pos("informal")}
  JOIN votes t ON t.venue_id = v.id AND t.pos = ${pos("total")}
  WHERE v.district_id = $id AND NOT v.is_total AND t.votes > i.votes
  ORDER BY pct DESC`).all({ id: cand.id, pos: cand.pos }) as Row[];
const overall = db.query(`
  SELECT 100.0 * SUM(CASE WHEN c.pos = $pos THEN votes END)
    / (SUM(CASE c.kind WHEN 'total' THEN votes END) - SUM(CASE c.kind WHEN 'informal' THEN votes END)) AS pct
  FROM votes JOIN venues v ON v.id = venue_id JOIN columns c ON c.district_id = v.district_id AND c.pos = votes.pos
  WHERE v.district_id = $id AND v.is_total AND v.section IS NULL`).get({ id: cand.id, pos: cand.pos }) as { pct: number };
const [surname, given] = cand.name.split(", ");
const who = given ? `${given} ${surname.replace(/\b([A-Z])([A-Z]+)\b/g, (_, a, b) => a + b.toLowerCase())}` : cand.name;

const lo = Math.min(...rows.map((r) => r.pct));
const hi = Math.max(...rows.map((r) => r.pct));
// One-hue green ramp in OKLCH so equal share steps look like equal shade steps.
const shade = (pct: number) => {
  const t = hi === lo ? 1 : (pct - lo) / (hi - lo);
  const l = 0.95 - 0.5 * t;
  return { bg: `oklch(${l.toFixed(3)} ${(0.04 + 0.11 * t).toFixed(3)} 150)`, ink: l < 0.65 ? "#fff" : "#0b2a12" };
};
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const n = (x: number) => x.toLocaleString("en-AU");

const body = rows.map((r) => {
  const { bg, ink } = shade(r.pct);
  return `<tr><th scope="row">${esc(r.name)}</th><td class="sec">${esc(r.section)}</td>
    <td>${n(r.greens)}</td><td>${n(r.formal)}</td>
    <td class="heat" style="background:${bg};color:${ink}" title="${esc(r.name)}: ${n(r.greens)} of ${n(r.formal)} formal votes">${r.pct.toFixed(1)}%</td></tr>`;
}).join("\n");

await Bun.write(out, `<!doctype html>
<html lang="en-AU"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Greens first preferences by voting centre – ${esc(district)}</title>
<style>
  :root { color-scheme: light dark; --fg: #1a1a1a; --muted: #666; --bg: #fff; --rule: #e4e4e4; }
  @media (prefers-color-scheme: dark) { :root { --fg: #eee; --muted: #9a9a9a; --bg: #161616; --rule: #333; } }
  body { font: 15px/1.4 system-ui, sans-serif; color: var(--fg); background: var(--bg); max-width: 46rem; margin: 2rem auto; padding: 0 1rem; }
  h1 { font-size: 1.35rem; margin: 0 0 .25rem; }
  p { color: var(--muted); margin: 0 0 1.25rem; }
  table { border-collapse: separate; border-spacing: 0 2px; width: 100%; font-variant-numeric: tabular-nums; }
  th, td { padding: .45rem .75rem; text-align: right; }
  thead th { font-size: .8rem; font-weight: 600; color: var(--muted); border-bottom: 1px solid var(--rule); }
  th[scope=row], thead th:nth-child(-n+2), .sec { text-align: left; }
  th[scope=row] { font-weight: 500; }
  .sec { color: var(--muted); font-size: .85rem; }
  .heat { font-weight: 600; min-width: 5rem; border-radius: 4px; }
  tbody tr:hover th, tbody tr:hover td:not(.heat) { background: color-mix(in srgb, var(--fg) 6%, transparent); }
  .legend { display: flex; align-items: center; gap: .5rem; font-size: .8rem; color: var(--muted); margin: 0 0 1rem; }
  .legend span.ramp { flex: 0 0 10rem; height: .7rem; border-radius: 4px; background: linear-gradient(to right, ${shade(lo).bg}, ${shade(hi).bg}); }
</style></head><body>
<h1>${esc(who)} (Greens): first preferences by voting centre</h1>
<p>${esc(district)} District, provisional count. Share of formal votes; district overall ${overall.pct.toFixed(1)}%.</p>
<div class="legend">${lo.toFixed(1)}%<span class="ramp"></span>${hi.toFixed(1)}%</div>
<table>
<thead><tr><th>Voting centre</th><th>Type</th><th>Greens votes</th><th>Formal votes</th><th>Greens share</th></tr></thead>
<tbody>
${body}
</tbody></table>
</body></html>
`);
console.log(`${rows.length} centres -> ${out}`);
