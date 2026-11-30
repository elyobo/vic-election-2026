<script>
	// Mirrors inputs into the query string so a filtered page can be shared; Evidence 40 only does this for Tabs.
	export let values;
	export let defaults;

	$: if (typeof location !== 'undefined') {
		const url = new URL(location.href);
		for (const [name, value] of Object.entries(values)) {
			if (value == null || value === defaults[name]) url.searchParams.delete(name);
			else url.searchParams.set(name, value);
		}
		history.replaceState(history.state, '', url);
	}
</script>
