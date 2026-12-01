<script>
	import '@evidence-dev/tailwind/fonts.css';
	import '../app.css';
	import { page } from '$app/stores';
	import { EvidenceDefaultLayout } from '@evidence-dev/core-components';
	export let data;

	// The sidebar's own highlight compares the path without the base path, so it never matches under deployment.basePath.
	// District pages aren't in the sidebar, so they highlight Districts.
	$: current = $page.url.pathname.replace(/\/$/, '').replace(/(\/districts)\/.+/, '$1');
</script>

<EvidenceDefaultLayout {data}>
	<slot slot="content" />
</EvidenceDefaultLayout>

<svelte:head>
	{@html `<style>:is(aside, #mobileScrollable) a:is([href="${current}"], [href="${current}/"]) { color: var(--primary) !important; }</style>`}
</svelte:head>
