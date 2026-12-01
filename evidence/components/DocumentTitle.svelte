<script>
	import { onMount } from 'svelte';
	export let title;
	onMount(() => title && (document.title = title));
</script>

<!-- Rendered after the page's own <title>, so it wins in SSR as on the client. -->
<svelte:head>{#if title}<title>{title}</title>{/if}</svelte:head>
