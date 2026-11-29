<!--
	Election-day voting centres as Voronoi cells (static/cells.geojson, from seeds/cells.py).
	Shades each cell by the winning candidate's party colour, or by one party's share (or swing since 2022) when
	`party` is set; intensity follows share, as in the results table.
	data: rows of district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes.
-->
<script>
	import { onMount } from 'svelte';
	import { addBasePath } from '@evidence-dev/sdk/utils/svelte';
	import 'leaflet/dist/leaflet.css';

	export let data;
	export let party = '%';
	export let district = '%';
	export let leadsOnly = false;
	export let intensity = true;
	export let maxOpacity = 100;
	// With a party chosen, shade by its change in share since 2022 instead.
	export let swing = false;
	export let height = 640;

	let el, L, map, layer, cells, cellsFailed;
	let dark = false;
	let rows = [];

	// Synchronous, because Svelte ignores the cleanup an async onMount returns.
	onMount(() => {
		const html = document.documentElement;
		const theme = () => (dark = html.getAttribute('data-theme') === 'dark');
		theme();
		const observer = new MutationObserver(theme);
		observer.observe(html, { attributes: true, attributeFilter: ['data-theme'] });
		init();
		return () => {
			observer.disconnect();
			map?.remove();
		};
	});

	async function init() {
		L = await import('leaflet');
		map = L.map(el, { preferCanvas: true, zoomSnap: 0.25, zoomDelta: 0.5, wheelPxPerZoomLevel: 120 });
		// CARTO, Evidence's default basemap, now needs an API key.
		L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
			attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors; results and 2022 centres: &copy; Victorian Electoral Commission; boundaries: Electoral Boundaries Commission; addresses: G-NAF',
			maxZoom: 18,
			className: 'greyscale'
		}).addTo(map);
		// Not offered on iPhone, which only allows video full screen.
		if (el.requestFullscreen) {
			const full = L.control({ position: 'topleft' });
			full.onAdd = () => {
				const bar = L.DomUtil.create('div', 'leaflet-bar');
				const a = L.DomUtil.create('a', '', bar);
				a.href = '#';
				a.role = 'button';
				a.title = 'Full screen';
				a.innerHTML =
					'<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" style="display:inline;vertical-align:middle"><path d="M1 6V1h5M10 1h5v5M15 10v5h-5M6 15H1v-5"/></svg>';
				L.DomEvent.on(a, 'click', (e) => {
					L.DomEvent.preventDefault(e);
					document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen();
				});
				return bar;
			};
			full.addTo(map);
		}
		el.addEventListener('fullscreenchange', () => map.invalidateSize());
		try {
			const r = await fetch(addBasePath('/cells.geojson'));
			if (!r.ok) throw new Error(`cells.geojson: HTTP ${r.status}`);
			cells = await r.json();
		} catch (e) {
			console.error(e);
			cellsFailed = true;
		}
	}

	$: load(data);
	async function load(q) {
		await q?.fetch?.();
		if (q === data) rows = Array.from(q ?? []);
	}

	$: byVenue = rows.reduce((m, r) => {
		const k = `${r.district}|${r.venue}`;
		(m[k] ??= []).push(r);
		return m;
	}, {});

	const share = (votes, formal) => (formal > 0 ? votes / formal : null);
	// Fills need more weight over the dark basemap to read as strongly as over the light one.
	$: maxFill = (maxOpacity ?? 100) / 100;
	$: minFill = Math.min(dark ? 0.25 : 0.1, maxFill);
	const opacity = (s) =>
		minFill +
		(maxFill - minFill) * (intensity ? Math.min(Math.max((s - range.lo) / (range.hi - range.lo || 1), 0), 1) : 1);
	const pct = (s) => `${(100 * s).toFixed(1)}%`;
	const pts = (s) => `${s >= 0 ? '+' : '−'}${Math.abs(100 * s).toFixed(1)}`;
	const GAIN = '#1a9850';
	const LOSS = '#d73027';
	// The map draws on canvas, so a fill can be a canvas pattern. Made on first use: there's no document while prerendering.
	let hatch;
	const makeHatch = () => {
		const c = document.createElement('canvas');
		c.width = c.height = 6;
		const ctx = c.getContext('2d');
		ctx.strokeStyle = '#888';
		ctx.lineWidth = 1.5;
		ctx.beginPath();
		ctx.moveTo(0, 6);
		ctx.lineTo(6, 0);
		ctx.stroke();
		return ctx.createPattern(c, 'repeat');
	};
	const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

	// Candidates in a cell, summed over the venues sharing its point, each matched to a different 2022 centre.
	// priorFormal is null unless every venue matched one, and a candidate's prior is null unless they (or their party)
	// stood at each.
	function summarise(f) {
		const cands = {};
		let formal = 0;
		let priorFormal = 0;
		const priorVenues = [];
		for (const venue of f.properties.venues) {
			const rs = byVenue[`${f.properties.district}|${venue}`] ?? [];
			formal += rs[0]?.formal ?? 0;
			priorFormal = rs[0]?.prior_venue == null || priorFormal == null ? null : priorFormal + rs[0].prior_formal;
			if (rs[0]?.prior_venue != null) priorVenues.push(rs[0].prior_venue);
			for (const r of rs) {
				const c = (cands[r.candidate] ??= { ...r, votes: 0, prior: 0 });
				c.votes += r.votes;
				c.prior = r.prior_votes == null || c.prior == null ? null : c.prior + r.prior_votes;
			}
		}
		return { formal, priorFormal, priorVenues, cands: Object.values(cands).sort((a, b) => b.votes - a.votes) };
	}
	const swingOf = (c, sum) =>
		c.prior == null || !sum.priorFormal ? null : share(c.votes, sum.formal) - share(c.prior, sum.priorFormal);

	// The leading candidate's, or the chosen party's, colour and share; null if the party isn't standing there
	// (or, with leadsOnly, isn't leading there). With swing, a hatch and no share if the centre has no 2022 match.
	function shade(sum) {
		if (party === '%') return { colour: sum.cands[0].colour, s: share(sum.cands[0].votes, sum.formal) };
		const mine = sum.cands.filter((c) => c.party === party);
		if (!mine.length || (leadsOnly && sum.cands[0].party !== party)) return null;
		if (swinging) {
			if (sum.priorFormal == null) return { colour: (hatch ??= makeHatch()), s: null };
			const s = swingOf(mine[0], sum);
			return s == null ? null : { colour: s < 0 ? LOSS : GAIN, s: Math.abs(s) };
		}
		// The party's top candidate alone: "Independent" groups unrelated candidates.
		return { colour: mine[0].colour, s: share(mine[0].votes, sum.formal) };
	}

	function style(sum) {
		const none = { color: '#888', weight: 0.5, fillColor: '#ccc', fillOpacity: 0.3 };
		if (!sum.formal) return none;
		const sh = shade(sum);
		return sh ? { ...none, fillColor: sh.colour, fillOpacity: sh.s == null ? 1 : opacity(sh.s) } : { ...none, fillOpacity: 0 };
	}

	function tooltip(f, sum) {
		const head = `<b>${esc(f.properties.venues.join(', '))}</b><br>${esc(f.properties.district)}`;
		if (!sum.formal) return `${head}<br>No votes counted yet`;
		const lines = sum.cands
			.slice(0, 4)
			.map((c) => {
				const s = swingOf(c, sum);
				return `${pct(share(c.votes, sum.formal))}${s == null ? '' : ` (${pts(s)})`} ${esc(c.candidate)} (${esc(c.party)})`;
			});
		const since = sum.priorFormal
			? `; swing in points since 2022 at ${esc(sum.priorVenues.join(', '))}`
			: swinging
				? '; no 2022 centre matched'
				: '';
		return `${head}<br>${sum.formal.toLocaleString()} formal votes${since}<br>${lines.join('<br>')}`;
	}

	// Reactive, so the statements using it re-run when the district changes.
	$: shown = (d) => district === '%' || d === district;
	const votes = (n) => `${n.toLocaleString()} formal vote${n === 1 ? '' : 's'}`;
	// Centres in the results with no cell: not geolocated, outside the district and nearest to none of it, or new since
	// cells.geojson was generated.
	$: mapped = new Set(cells?.features.flatMap((f) => f.properties.venues.map((v) => `${f.properties.district}|${v}`)));
	$: unmapped = cells
		? Object.entries(byVenue)
				.filter(([k, rs]) => !mapped.has(k) && shown(rs[0].district))
				.map(([, rs]) => ({ name: rs[0].venue, district: rs[0].district, formal: rs[0].formal ?? 0 }))
				.sort((a, b) => b.formal - a.formal)
		: [];
	$: approximate = (cells?.features ?? [])
		.filter((f) => ['street', 'locality'].includes(f.properties.precision) && shown(f.properties.district))
		.map((f) => ({
			name: f.properties.venues.join(', '),
			district: f.properties.district,
			precision: f.properties.precision,
			formal: byVenue && summarise(f).formal
		}))
		.sort((a, b) => b.formal - a.formal);

	let shownDistrict;
	let range = { lo: 0.2, hi: 0.6 };
	let swatch = '#888';
	let comparable = true;
	let hatched = false;
	$: swinging = swing && party !== '%';
	$: if (map && cells) draw(byVenue, party, district, leadsOnly, intensity, minFill, maxFill, swinging);
	function draw() {
		layer?.remove();
		const features = cells.features.filter((f) => district === '%' || f.properties.district === district);
		const sums = new Map(features.map((f) => [f, summarise(f)]));
		// One party's share varies over a narrow band, so its shading spans the shown cells' range; winners use a fixed one.
		const shades = [...sums.values()].filter((s) => s.formal).map(shade).filter(Boolean);
		const ss = shades.map((sh) => sh.s).filter((s) => s != null);
		comparable = ss.length > 0;
		hatched = ss.length < shades.length;
		range =
			party === '%' || !ss.length
				? { lo: 0.2, hi: 0.6 }
				: swinging
					? // A few small centres swing wildly; scaling to them would wash out the rest.
						{ lo: 0, hi: ss.toSorted((a, b) => a - b)[Math.floor(0.95 * (ss.length - 1))] }
					: { lo: Math.min(...ss), hi: Math.max(...ss) };
		swatch = party === '%' ? '#888' : (shades.find((sh) => sh.s != null)?.colour ?? '#888');
		layer = L.geoJSON(
			{ type: 'FeatureCollection', features },
			{
				style: (f) => style(sums.get(f)),
				onEachFeature: (f, l) => l.bindTooltip(() => tooltip(f, sums.get(f)), { sticky: true })
			}
		).addTo(map);
		if (district !== shownDistrict && features.length) {
			map.fitBounds(layer.getBounds());
			shownDistrict = district;
		}
	}
</script>

<div bind:this={el} style="height: {height}px; isolation: isolate" class="rounded border border-base-300 mt-4" />
{#if swinging && hatched}
	<p class="text-sm mb-1 flex items-center gap-2">
		<span
			class="inline-block w-6 h-3 rounded shrink-0 border border-base-300"
			style="background: repeating-linear-gradient(45deg, #888 0 1.5px, transparent 1.5px 4px)"
		/>
		<span class="text-base-content-muted">Hatched: no 2022 centre matched, so no swing (each 2022 centre matches at most one; see the results page)</span>
	</p>
{/if}
{#if swinging && !comparable}
	<p class="text-sm mb-4 text-base-content-muted">No cell shown has a 2022 comparison for {party}.</p>
{:else if swinging}
	<p class="text-sm mb-4 flex items-center gap-2" class:hidden={!intensity}>
		Shading
		<span class="whitespace-nowrap">{pts(-range.hi)} or more</span>
		<span
			class="inline-block w-32 h-3 rounded shrink-0"
			style="background: linear-gradient(to right, color-mix(in srgb, {LOSS} {opacity(range.hi) * 100}%, transparent), color-mix(in srgb, {LOSS} {opacity(range.lo) * 100}%, transparent) 50%, color-mix(in srgb, {GAIN} {opacity(range.lo) * 100}%, transparent) 50%, color-mix(in srgb, {GAIN} {opacity(range.hi) * 100}%, transparent))"
		/>
		<span class="whitespace-nowrap">{pts(range.hi)} or more</span>
		<span class="text-base-content-muted">
			points of formal votes for {party} since 2022, where the centre matches a 2022 one and {party} stood at both
		</span>
	</p>
{:else}
	<p class="text-sm mb-4 flex items-center gap-2" class:hidden={!intensity}>
		Shading
		<span>{pct(range.lo)}{party === '%' ? ' or less' : ''}</span>
		<span
			class="inline-block w-32 h-3 rounded"
			style="background: linear-gradient(to right, color-mix(in srgb, {swatch} {opacity(range.lo) * 100}%, transparent), color-mix(in srgb, {swatch} {opacity(range.hi) * 100}%, transparent))"
		/>
		<span>{pct(range.hi)}{party === '%' ? ' or more' : ''}</span>
		<span class="text-base-content-muted">
			{party === '%' ? "of formal votes for the leading candidate, in their party's colour" : `of formal votes for ${party}, across the cells shown`}
		</span>
	</p>
{/if}

{#if cellsFailed}
	<p class="text-sm mb-4">The map's voting centre areas didn't load; try reloading the page.</p>
{:else if cells}
	<div class="text-sm mb-4">
		{#if unmapped.length}
			<details>
				<summary>
					Not mapped: {unmapped.length} centre{unmapped.length === 1 ? '' : 's'} with no location, or outside the district
					and nearest to none of it,
					{votes(unmapped.reduce((t, c) => t + c.formal, 0))}
				</summary>
				<ul class="list-disc ml-6">
					{#each unmapped as c}<li>{c.name} ({c.district}): {votes(c.formal)}</li>{/each}
				</ul>
			</details>
		{:else}
			<p>Every election-day centre {district === '%' ? '' : 'here '}is mapped.</p>
		{/if}
		{#if approximate.length}
			<details>
				<summary>
					Placed approximately: {approximate.length} centre{approximate.length === 1 ? '' : 's'} at their street or
					suburb rather than their address, {votes(approximate.reduce((t, c) => t + c.formal, 0))}
				</summary>
				<ul class="list-disc ml-6">
					{#each approximate as c}<li>{c.name} ({c.district}): at its {c.precision === 'street' ? 'street' : 'suburb'}, {votes(c.formal)}</li>{/each}
				</ul>
			</details>
		{/if}
	</div>
{/if}

<style>
	div :global(.greyscale) {
		filter: grayscale(1) opacity(0.6);
	}
	/* Dark enough that party colours stand out; inverted at partial opacity left a mid-grey that muddied them. */
	:global(html[data-theme='dark']) div :global(.greyscale) {
		filter: grayscale(1) invert(1) brightness(0.55) contrast(1.2);
	}
</style>
