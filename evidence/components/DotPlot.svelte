<!--
	One row per place, a dot per candidate at their share or vote count, for the 100 places in `district` where `party` polled best by that measure, best first, or the first 100 alphabetically if `party` is '%'; '%' for `district` is all.
	data: rows of place, district, candidate, party, colour, votes, share.
	measure: 'share' or 'votes'.
-->
<script>
	import { ECharts } from '@evidence-dev/core-components';

	export let data;
	export let party;
	export let district = '%';
	export let measure = 'share';

	const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

	$: rows = data.filter((r) => r.place != null && (district === '%' || r.district === district));
	$: places = (party === '%'
		? [...new Set(rows.map((r) => r.place))].sort((a, b) => a.localeCompare(b))
		: [...new Set(rows.filter((r) => r.party === party).sort((a, b) => b[measure] - a[measure]).map((r) => r.place))]
	).slice(0, 100);
	$: shown = new Set(places);
	$: parties = [...new Set(rows.map((r) => r.party))].sort();
	$: config = {
		grid: { left: 8, right: 24, top: 72, bottom: 8, containLabel: true },
		legend: { type: 'scroll', top: 0 },
		tooltip: {
			trigger: 'item',
			formatter: (p) => `${esc(p.value[2])}<br>${esc(p.seriesName)}<br>${esc(p.value[1])}: ${p.value[3].toLocaleString()} votes (${p.value[4].toFixed(1)}%)`
		},
		xAxis: { type: 'value', min: 0, position: 'top', name: measure === 'votes' ? 'Votes' : 'Share of formal votes (%)', nameLocation: 'middle', nameGap: 24 },
		yAxis: { type: 'category', data: places, inverse: true, axisTick: { show: false }, axisLabel: { interval: 0 }, splitLine: { show: true } },
		series: parties.map((name) => {
			const rs = rows.filter((r) => r.party === name && shown.has(r.place));
			return {
				name,
				type: 'scatter',
				// Drawn on top, so its dots keep their tooltips where another party's overlap.
				z: name === party ? 3 : 2,
				symbolSize: 9,
				itemStyle: { color: rs[0]?.colour, borderColor: '#888', borderWidth: 0.5 },
				data: rs.map((r) => [r[measure], r.place, r.candidate, r.votes, r.share])
			};
		}).filter((s) => s.data.length)
	};
</script>

{#if places.length}
	<ECharts {config} data={rows} height="{places.length * 22 + 100}px" />
{:else if data.dataLoaded}
	<p>No results for {party} here.</p>
{/if}
