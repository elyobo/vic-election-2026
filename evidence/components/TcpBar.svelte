<!--
	A district's 2CP count as one bar: the two shares always add to 100%, each segment in its party colour, a mark at 50%.
	a, b: rows of candidate, party, colour, votes, tcp_votes; a is drawn on the left.
-->
<script>
	export let a;
	export let b;
	// Query rows arrive after the first render.
	$: ready = a?.votes != null && b?.votes != null;
	const share = (c) => (100 * c.votes) / c.tcp_votes;
	$: [lead, trail] = ready && a.votes < b.votes ? [b, a] : [a, b];
</script>

{#if ready}
<div class="my-4">
	<p class="font-semibold mb-2">
		{#if lead.votes === trail.votes}
			Tied on {lead.votes.toLocaleString()} votes each.
		{:else}
			{lead.candidate} ({lead.party}) leads by {(lead.votes - trail.votes).toLocaleString()} votes.
		{/if}
	</p>
	<div class="flex justify-between items-end">
		{#each [a, b] as c, i}
			<div class={i ? 'text-right' : ''}>
				<div class="text-xl font-semibold">{share(c).toFixed(1)}%</div>
				<div class="text-base-content-muted">{c.votes.toLocaleString()}</div>
			</div>
		{/each}
	</div>
	<div class="relative flex h-3 my-1 gap-0.5" role="img" aria-label="{a.candidate} {share(a).toFixed(1)}%, {b.candidate} {share(b).toFixed(1)}%">
		<div class="rounded-l" style="width: {share(a)}%; background: {a.colour}" />
		<div class="rounded-r" style="width: {share(b)}%; background: {b.colour}" />
		<div class="absolute left-1/2 -top-1 -bottom-1 w-px bg-base-content" />
	</div>
	<div class="flex justify-between">
		{#each [a, b] as c, i}
			<div class={i ? 'text-right' : ''}>
				<div class="font-semibold">{c.candidate}</div>
				<div class="text-base-content-muted">{c.party}</div>
			</div>
		{/each}
	</div>
</div>
{/if}
