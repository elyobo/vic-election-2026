<!--
	Election-day voting centres as Voronoi cells (static/cells.geojson, from seeds/cells.py), with level="point" as dots
	sized by formal votes (static/points.geojson, from seeds/points.py), or with level="district" as districts
	(static/districts.geojson, from seeds/districts.py), or with level="tcp" as districts on the two-candidate-preferred
	(2CP) count, which has no 2022 comparison. District boundaries are outlined at every level. Tooltips add the other
	count where it has votes: 2CP under first preferences, and first preferences under 2CP.
	Shades each area by the winning candidate's party colour, or by one party's share (or swing since 2022) when
	`party` is set; intensity follows share, as in the results table. `party` '+' or '-' shades by the party colour of
	the candidate who gained or lost most since 2022, intensity following the swing.
	data: rows of district, venue, candidate, party, colour, votes, formal, prior_venue, prior_formal, prior_votes.
	districtData: rows of district, candidate, party, colour, votes, formal, venues_reporting, venues, prior_formal, prior_votes.
	tcpData: rows of district, section, venue, candidate, party, colour, votes, tcp_votes (both candidates' votes), as in
	sources/vec/tcp_results.sql; the district's own rows have a null section.
-->
<script>
	import { onMount } from 'svelte';
	import { addBasePath } from '@evidence-dev/sdk/utils/svelte';
	import 'leaflet/dist/leaflet.css';

	export let data;
	export let districtData;
	export let tcpData = null;
	export let level = 'centre';
	export let party = '%';
	export let district = '%';
	export let leadsOnly = false;
	export let intensity = true;
	export let maxOpacity = 100;
	// With a party chosen, shade by its change in share since 2022 instead.
	export let swing = false;
	export let height = 640;

	let el, L, map, layer, outline, outlinePane;
	// file → its FeatureCollection; undefined while loading, null if it failed.
	let areas = {};
	let dark = false;
	let rows = [];
	let districtRows = [];
	let tcpRows = [];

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
		// Leaflet 1.9 wheel-zooms in steps and drops input that arrives mid-animation; the plugin eases instead.
		await import('@luomus/leaflet-smooth-wheel-zoom');
		map = L.map(el, { preferCanvas: true, zoomSnap: 0.25, zoomDelta: 0.5, scrollWheelZoom: false, smoothWheelZoom: true });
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
		map.on('zoomend', () => layer?.eachLayer((l) => l.options.base && l.setRadius(l.options.base * grow())));
		// Its own pane, so its own canvas: stacked over areas or under points by z-index (the overlay pane is 400), and
		// letting hovers through to the areas.
		outlinePane = map.createPane('outline');
		outlinePane.style.pointerEvents = 'none';
	}

	// Each file loads the first time it's needed.
	$: if (map) for (const file of [view.file, DISTRICTS]) if (!(file in areas)) fetchAreas(file);
	async function fetchAreas(file) {
		areas[file] = undefined;
		try {
			const r = await fetch(addBasePath(file));
			if (!r.ok) throw new Error(`${file}: HTTP ${r.status}`);
			areas[file] = await r.json();
		} catch (e) {
			console.error(e);
			areas[file] = null;
		}
	}
	const DISTRICTS = '/districts.geojson';

	$: load(data, (r) => (rows = r), () => data);
	$: load(districtData, (r) => (districtRows = r), () => districtData);
	$: load(tcpData, (r) => (tcpRows = r.map((x) => ({ ...x, formal: x.tcp_votes }))), () => tcpData);
	async function load(q, set, current) {
		await q?.fetch?.();
		if (q === current()) set(Array.from(q ?? []));
	}

	$: byVenue = rows.reduce((m, r) => {
		const k = `${r.district}|${r.venue}`;
		(m[k] ??= []).push(r);
		return m;
	}, {});
	const byName = (rs) =>
		rs.reduce((m, r) => {
			(m[r.district] ??= []).push(r);
			return m;
		}, {});
	$: byDistrict = byName(districtRows);
	$: byTcp = byName(tcpRows.filter((r) => r.section == null));
	$: byTcpVenue = tcpRows.reduce((m, r) => {
		if (r.section === 'Ordinary votes') (m[`${r.district}|${r.venue}`] ??= []).push(r);
		return m;
	}, {});
	// What differs between levels. groups: an area's results, one list of candidate rows per centre (or the district's own).
	$: centre = {
		file: '/cells.geojson',
		listsCentres: true,
		unit: 'formal votes',
		empty: () => 'No votes counted yet',
		range: { lo: 0.2, hi: 0.6 },
		unmappedWhy: 'with no location, or outside the district and nearest to none of it',
		groups: (f) => f.properties.venues.map((v) => byVenue[`${f.properties.district}|${v}`] ?? []),
		other: { name: '2CP', unit: 'votes', groups: (f) => f.properties.venues.map((v) => byTcpVenue[`${f.properties.district}|${v}`] ?? []) },
		head: (f) => `<b>${esc(f.properties.venues.join(', '))}</b><br>${esc(f.properties.district)}`,
		priorAt: (sum) => ` at ${esc(sum.priorVenues.join(', '))}`,
		noPrior: 'no 2022 centre matched',
		hatchNote: 'Hatched: no 2022 centre matched, so no swing (each 2022 centre matches at most one; see First preferences by voting centre)',
		swingWhere: 'where the centre matches a 2022 one and',
		failed: "The map's voting centre areas didn't load; try reloading the page."
	};
	$: districtView = {
		file: DISTRICTS,
		listsCentres: false,
		unit: 'formal votes',
		empty: () => 'No votes counted yet',
		range: { lo: 0.2, hi: 0.6 },
		// The outline draws the boundaries.
		stroke: { stroke: false },
		groups: (f) => [byDistrict[f.properties.district] ?? []],
		other: { name: '2CP', unit: 'votes', groups: (f) => [byTcp[f.properties.district] ?? []] },
		head: (f, sum) => `<b>${esc(f.properties.district)}</b>${sum.reporting ? `<br>${sum.reporting}` : ''}`,
		priorAt: () => '',
		noPrior: 'no 2022 results',
		hatchNote: 'Hatched: no 2022 results for the district, so no swing',
		swingWhere: 'where',
		failed: "The map's district outlines didn't load; try reloading the page."
	};
	$: views = {
		centre,
		point: {
			...centre,
			file: '/points.geojson',
			points: true,
			unmappedWhy: 'with no location',
			stroke: { color: ink, weight: 1 },
			failed: "The map's voting centre points didn't load; try reloading the page."
		},
		district: districtView,
		tcp: {
			...districtView,
			groups: (f) => [byTcp[f.properties.district] ?? []],
			other: { name: 'First preferences', unit: 'formal votes', groups: districtView.groups },
			unit: '2CP votes',
			empty: (f) => (byTcp[f.properties.district] ? 'No 2CP votes counted yet' : 'No 2CP count published'),
			noSwing: true,
			// The leader's 2CP share is at least half.
			range: { lo: 0.5, hi: 0.75 }
		}
	};
	$: view = views[level] ?? views.centre;

	// Dots keep their pixel size until zoom 14, then their ground size, so close in they don't shrink against the streets.
	const grow = () => 2 ** Math.max(0, map.getZoom() - 14);
	const share = (votes, formal) => (formal > 0 ? votes / formal : null);
	// Fills need more weight over the dark basemap to read as strongly as over the light one.
	$: maxFill = (maxOpacity ?? 100) / 100;
	$: minFill = Math.min(dark ? 0.25 : 0.1, maxFill);
	$: ink = dark ? '#eee' : '#111';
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

	// Candidates in an area, summed over the venues sharing a cell's point, each matched to a different 2022 centre.
	// priorFormal is null unless every venue matched one (or the district has 2022 results), and a candidate's prior is
	// null unless they (or their party) stood at each.
	function summarise(f, groups = view.groups(f)) {
		const cands = {};
		let formal = 0;
		let priorFormal = 0;
		const priorVenues = [];
		let reporting;
		for (const rs of groups) {
			formal += rs[0]?.formal ?? 0;
			priorFormal = rs[0]?.prior_formal == null || priorFormal == null ? null : priorFormal + rs[0].prior_formal;
			if (rs[0]?.prior_venue != null) priorVenues.push(rs[0].prior_venue);
			if (rs[0]?.venues) reporting = `${rs[0].venues_reporting} of ${rs[0].venues} counts reporting`;
			for (const r of rs) {
				const c = (cands[r.candidate] ??= { ...r, votes: 0, prior: 0 });
				c.votes += r.votes;
				c.prior = r.prior_votes == null || c.prior == null ? null : c.prior + r.prior_votes;
			}
		}
		return { formal, priorFormal, priorVenues, reporting, cands: Object.values(cands).sort((a, b) => b.votes - a.votes) };
	}
	const swingOf = (c, sum) =>
		c.prior == null || !sum.priorFormal ? null : share(c.votes, sum.formal) - share(c.prior, sum.priorFormal);

	// The leading candidate's, or the chosen party's, colour and share; null if the party isn't standing there
	// (or, with leadsOnly, isn't leading there). With swing, a hatch and no share if the centre has no 2022 match.
	// Ranking by swing considers only candidates with a 2022 comparison.
	function shade(sum) {
		if (ranking) {
			if (sum.priorFormal == null) return { colour: (hatch ??= makeHatch()), s: null };
			let top = null;
			let most = 0;
			for (const c of sum.cands) {
				const s = ranking * (swingOf(c, sum) ?? 0);
				if (s > most) [top, most] = [c, s];
			}
			return top && { colour: top.colour, s: most, top };
		}
		if (chosen === '%') return { colour: sum.cands[0].colour, s: share(sum.cands[0].votes, sum.formal) };
		const mine = sum.cands.filter((c) => c.party === chosen);
		if (!mine.length || (leadsOnly && sum.cands[0].party !== chosen)) return null;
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

	function lines(sum, swings) {
		const ls = sum.cands.slice(0, 4).map((c) => {
			const s = swings ? swingOf(c, sum) : null;
			return `${pct(share(c.votes, sum.formal))}${s == null ? '' : ` (${pts(s)})`} ${esc(c.candidate)} (${esc(c.party)})`;
		});
		const more = sum.cands.length - ls.length;
		if (more) ls.push(`+${more} more candidate${more === 1 ? '' : 's'}`);
		return ls.join('<br>');
	}

	// Only if every venue in the area has votes in the other count, so it covers the same votes.
	function other(f) {
		const groups = view.other.groups(f);
		if (!groups.every((rs) => rs[0]?.formal)) return '';
		const sum = summarise(f, groups);
		return `<br><b>${view.other.name}</b>: ${sum.formal.toLocaleString()} ${view.other.unit}<br>${lines(sum, false)}`;
	}

	function tooltip(f, sum) {
		const head = view.head(f, sum);
		if (!sum.formal) return `${head}<br>${view.empty(f)}${other(f)}`;
		const since = sum.priorFormal
			? `; swing in points since 2022${view.priorAt(sum)}`
			: swinging
				? `; ${view.noPrior}`
				: '';
		// The ranked candidate may not be among the top four by votes.
		const top = ranking && shade(sum)?.top;
		const ranked = top
			? `<br><b>Biggest ${ranking > 0 ? 'gain' : 'loss'}: ${esc(top.candidate)} (${esc(top.party)}) ${pts(swingOf(top, sum))}</b>`
			: '';
		return `${head}<br>${sum.formal.toLocaleString()} ${view.unit}${since}${ranked}<br>${lines(sum, true)}${other(f)}`;
	}

	// Reactive, so the statements using it re-run when the district changes.
	$: shown = (d) => district === '%' || d === district;
	const votes = (n) => `${n.toLocaleString()} formal vote${n === 1 ? '' : 's'}`;
	// Centres in the results with no cell or point: not geolocated, (for cells) outside the district and nearest to none
	// of it, or new since the file was generated.
	$: located = view.listsCentres ? areas[view.file] : null;
	$: mapped = new Set(located?.features.flatMap((f) => f.properties.venues.map((v) => `${f.properties.district}|${v}`)));
	$: unmapped = located
		? Object.entries(byVenue)
				.filter(([k, rs]) => !mapped.has(k) && shown(rs[0].district))
				.map(([, rs]) => ({ name: rs[0].venue, district: rs[0].district, formal: rs[0].formal ?? 0 }))
				.sort((a, b) => b.formal - a.formal)
		: [];
	$: approximate = (located?.features ?? [])
		.filter((f) => ['street', 'locality'].includes(f.properties.precision) && shown(f.properties.district))
		.map((f) => ({
			name: f.properties.venues.join(', '),
			district: f.properties.district,
			precision: f.properties.precision,
			formal: centre.groups(f).reduce((t, rs) => t + (rs[0]?.formal ?? 0), 0)
		}))
		.sort((a, b) => b.formal - a.formal);

	let range = { lo: 0.2, hi: 0.6 };
	let swatch = '#888';
	let comparable = true;
	let hatched = false;
	let unmoved = false;
	// Gain and loss need a 2022 comparison; without one they show the leader.
	$: chosen = view.noSwing && (party === '+' || party === '-') ? '%' : party;
	// 1 for the biggest gain, -1 for the biggest loss.
	$: ranking = { '+': 1, '-': -1 }[chosen] ?? 0;
	// Ranking compares with 2022 too.
	$: swinging = !view.noSwing && (!!ranking || (swing && chosen !== '%'));
	// Not `shown`: the statements using this may run before it updates.
	const inDistrict = (f) => district === '%' || f.properties.district === district;
	$: if (outlinePane) outlinePane.style.zIndex = view.points ? 350 : 450;
	// Before draw, so a new district's fit includes its outline.
	$: if (map && areas[DISTRICTS] !== undefined) drawOutline(district, ink);
	function drawOutline() {
		outline?.remove();
		outline =
			areas[DISTRICTS] &&
			L.geoJSON(
				{ type: 'FeatureCollection', features: areas[DISTRICTS].features.filter(inDistrict) },
				{ pane: 'outline', style: { color: ink, weight: 1.5, fill: false }, interactive: false }
			).addTo(map);
		if (outline && district === fitted.district && !fitted.outline) fit();
	}
	$: if (map && areas[view.file] === null) {
		layer?.remove();
		layer = null;
	}
	$: if (map && areas[view.file]) draw(view, chosen, district, leadsOnly, intensity, minFill, maxFill, swinging, ranking);
	function draw() {
		layer?.remove();
		const features = areas[view.file].features.filter(inDistrict);
		const sums = new Map(features.map((f) => [f, summarise(f)]));
		// One party's share varies over a narrow band, so its shading spans the shown cells' range; winners use a fixed one.
		const counted = [...sums.values()].filter((s) => s.formal);
		const shades = counted.map(shade).filter(Boolean);
		const ss = shades.map((sh) => sh.s).filter((s) => s != null);
		comparable = ss.length > 0;
		// Ranking leaves an area clear when it has a 2022 comparison but nobody moved that way.
		unmoved = !!ranking && counted.some((s) => s.priorFormal != null);
		hatched = ss.length < shades.length;
		range =
			chosen === '%' || !ss.length
				? view.range
				: swinging
					? // A few small centres swing wildly; scaling to them would wash out the rest.
						{ lo: 0, hi: ss.toSorted((a, b) => a - b)[Math.floor(0.95 * (ss.length - 1))] }
					: { lo: Math.min(...ss), hi: Math.max(...ss) };
		swatch = chosen === '%' || ranking ? '#888' : (shades.find((sh) => sh.s != null)?.colour ?? '#888');
		// Dot area in proportion to formal votes, the largest shown at radius 12.
		const most = Math.max(1, ...counted.map((sum) => sum.formal));
		const radius = (f) => Math.max(2, 12 * Math.sqrt(sums.get(f).formal / most));
		// Largest first, so a centre reporting in several districts shows each dot, smaller ones on top to hover.
		if (view.points) features.sort((a, b) => sums.get(b).formal - sums.get(a).formal);
		let tips = (f) => tooltip(f, sums.get(f));
		if (view.points) {
			// A dot's tooltip covers every district reporting at its location, the hovered one first: similar sizes hide each other.
			const at = features.reduce((m, f) => ((m[f.geometry.coordinates.join()] ??= []).push(f), m), {});
			tips = (f) =>
				[f, ...at[f.geometry.coordinates.join()].filter((g) => g !== f)]
					.map((g) => tooltip(g, sums.get(g)))
					.join('<hr class="my-1">');
		}
		layer = L.geoJSON(
			{ type: 'FeatureCollection', features },
			{
				// An unshaded dot would be a bare ring; overlapping rings bury the shaded dots.
				filter: (f) => !view.points || !sums.get(f).formal || !!shade(sums.get(f)),
				style: (f) => ({ ...style(sums.get(f)), ...view.stroke }),
				pointToLayer: (f, ll) => L.circleMarker(ll, { radius: radius(f) * grow(), base: radius(f) }),
				onEachFeature: (f, l) => l.bindTooltip(() => tips(f), { sticky: true })
			}
		).addTo(map);
		if (district !== fitted.district) fit();
	}
	// Fits each new district once, and again if its outline arrives after its areas.
	let fitted = {};
	function fit() {
		if (!layer?.getLayers().length) return;
		const bounds = layer.getBounds();
		if (outline) bounds.extend(outline.getBounds());
		map.fitBounds(bounds);
		fitted = { district, outline: !!outline };
	}
</script>

<div bind:this={el} style="height: {height}px; isolation: isolate" class="rounded border border-base-300 mt-4" />
{#if swinging && hatched}
	<p class="text-sm mb-1 flex items-center gap-2">
		<span
			class="inline-block w-6 h-3 rounded shrink-0 border border-base-300"
			style="background: repeating-linear-gradient(45deg, #888 0 1.5px, transparent 1.5px 4px)"
		/>
		<span class="text-base-content-muted">{view.hatchNote}</span>
	</p>
{/if}
{#if swinging && !comparable}
	<p class="text-sm mb-4 text-base-content-muted">
		{unmoved
			? `No candidate ${ranking > 0 ? 'gained' : 'lost'} share since 2022 in the areas shown.`
			: `No area shown has a 2022 comparison${ranking ? '' : ` for ${party}`}.`}
	</p>
{:else if swinging && !ranking}
	<p class="text-sm mb-4 flex items-center gap-2" class:hidden={!intensity}>
		Shading
		<span class="whitespace-nowrap">{pts(-range.hi)} or less</span>
		<span
			class="inline-block w-32 h-3 rounded shrink-0"
			style="background: linear-gradient(to right, color-mix(in srgb, {LOSS} {opacity(range.hi) * 100}%, transparent), color-mix(in srgb, {LOSS} {opacity(range.lo) * 100}%, transparent) 50%, color-mix(in srgb, {GAIN} {opacity(range.lo) * 100}%, transparent) 50%, color-mix(in srgb, {GAIN} {opacity(range.hi) * 100}%, transparent))"
		/>
		<span class="whitespace-nowrap">{pts(range.hi)} or more</span>
		<span class="text-base-content-muted">
			points of formal votes for {party} since 2022, {view.swingWhere} {party} stood in both elections
		</span>
	</p>
{:else}
	<p class="text-sm mb-4 flex items-center gap-2" class:hidden={!intensity}>
		Shading
		<span class="whitespace-nowrap">{ranking ? '0' : `${pct(range.lo)}${chosen === '%' ? ' or less' : ''}`}</span>
		<span
			class="inline-block w-32 h-3 rounded shrink-0"
			style="background: linear-gradient(to right, color-mix(in srgb, {swatch} {opacity(range.lo) * 100}%, transparent), color-mix(in srgb, {swatch} {opacity(range.hi) * 100}%, transparent))"
		/>
		<span class="whitespace-nowrap">{ranking ? `${pts(ranking * range.hi)} or ${ranking > 0 ? 'more' : 'less'}` : `${pct(range.hi)}${chosen === '%' ? ' or more' : ''}`}</span>
		<span class="text-base-content-muted">
			{#if ranking}
				points of formal votes since 2022, in the party colour of the candidate who {ranking > 0 ? 'gained' : 'lost'} most,
				{view.swingWhere} the candidate (or their party) stood in both elections; clear where nobody {ranking > 0 ? 'gained' : 'lost'} share
			{:else}
				{chosen === '%' ? `of ${view.unit} for the leading candidate, in their party's colour` : `of ${view.unit} for ${chosen}, across the areas shown`}
			{/if}
		</span>
	</p>
{/if}

{#if areas[view.file] === null}
	<p class="text-sm mb-4">{view.failed}</p>
{:else if located}
	<div class="text-sm mb-4">
		{#if unmapped.length}
			<details>
				<summary>
					Not mapped: {unmapped.length} centre{unmapped.length === 1 ? '' : 's'} {view.unmappedWhy},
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
