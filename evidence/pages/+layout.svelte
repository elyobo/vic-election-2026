<script>
	import '@evidence-dev/tailwind/fonts.css';
	import '../app.css';
	import { page } from '$app/stores';
	import { base } from '$app/paths';
	import { EvidenceDefaultLayout } from '@evidence-dev/core-components';
	export let data;

	// The sidebar's own highlight compares the path without the base path, so it never matches under deployment.basePath.
	// District pages aren't in the sidebar, so they highlight Districts.
	$: current = $page.url.pathname.replace(/\/$/, '').replace(/(\/districts)\/.+/, '$1');
</script>

<EvidenceDefaultLayout {data}>
	<svelte:fragment slot="content">
		<slot />
		{#if !current.endsWith('/quality')}
			<footer class="mt-12 border-t border-base-300 pt-4 text-sm print:hidden">
				<a href="{base}/quality/" class="text-primary hover:underline">Data quality</a>
			</footer>
		{/if}
	</svelte:fragment>
</EvidenceDefaultLayout>

<svelte:head>
	{@html `<style>:is(aside, #mobileScrollable) a:is([href="${current}"], [href="${current}/"]) { color: var(--primary) !important; }</style>`}
</svelte:head>
