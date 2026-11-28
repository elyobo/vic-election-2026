// Writes seeds/party_colours.json: registered party -> Wikipedia's standard party colour, or null if it has none.
// Usage: bun seeds/party_colours.ts   (one request to the Wikipedia API)
import nominations from "./candidates.json";

// Wikipedia article for registered parties whose VEC registration name differs.
const ARTICLE: Record<string, string> = {
  "Australian Labor Party - Victorian Branch": "Australian Labor Party",
  "Liberal Party of Australia - Victorian Division": "Liberal Party of Australia",
  "National Party of Australia - Victoria": "National Party of Australia",
  "Australian Greens Victoria": "Australian Greens",
  "Australian Citizens Party (Victorian Division)": "Australian Citizens Party",
  "Family First Victoria": "Family First Party (2021)",
  "Democratic Labour Party (DLP)": "Democratic Labour Party (Australia, 1978)",
  "Libertarian Party (formerly Liberal Democrats)": "Libertarian Party (Australia)",
  "Shooters, Fishers and Farmers Party Victoria": "Shooters, Fishers and Farmers Party",
  "Legalise Cannabis Victoria": "Legalise Cannabis Australia",
  "The Republican Make Australia Great Again": "The Republican Party (Australia)",
  "Socialist Alliance": "Socialist Alliance (Australia)",
  "Free Palestine": "Free Palestine Party",
};
const NO_COLOUR = "#f8f9fa"; // Wikipedia's fallback when a party has no colour

const parties = [...new Set(Object.values(nominations).flatMap((d) => Object.values(d)).filter((p): p is string => !!p))].sort();
const text = parties.map((p) => `@@${p}@@{{party color|${ARTICLE[p] ?? p}}}`).join("\n");
const res = await fetch("https://en.wikipedia.org/w/api.php", {
  method: "POST",
  headers: { "user-agent": "vec-results-script/0.1", "content-type": "application/x-www-form-urlencoded" },
  body: new URLSearchParams({ action: "expandtemplates", format: "json", prop: "wikitext", text }),
});
if (!res.ok) throw new Error(`Wikipedia API: HTTP ${res.status}`);
const wikitext: string = (await res.json()).expandtemplates.wikitext;

const colours: Record<string, string | null> = {};
for (const [, party, hex] of wikitext.matchAll(/@@(.+?)@@&#35;([0-9a-f]{6})/gi)) {
  const c = `#${hex.toLowerCase()}`;
  colours[party] = c === NO_COLOUR ? null : c;
}
const missing = parties.filter((p) => !(p in colours));
if (missing.length) throw new Error(`no result for: ${missing.join("; ")}`);
await Bun.write(`${import.meta.dir}/party_colours.json`, JSON.stringify(colours, null, 1) + "\n");
console.log(colours);
