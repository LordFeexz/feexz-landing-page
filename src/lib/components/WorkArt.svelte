<script lang="ts">
	import {
		Activity,
		Braces,
		CreditCard,
		Database,
		MessagesSquare,
		Newspaper,
		Network,
		Server,
		Wallet
	} from '@lucide/svelte';
	let { motif }: { motif: string } = $props();
	const styles = {
		publishing: { icons: [Newspaper, Server, Database], label: 'Public site / API / Content' },
		finance: { icons: [Database, Server, Wallet], label: 'Data / Services / Payments' },
		health: { icons: [Activity, Server, Database], label: 'App / API / Storage' },
		social: {
			icons: [MessagesSquare, Newspaper, Network, Database],
			label: 'Chat / Messaging / Cache'
		},
		payments: { icons: [Braces, Database, CreditCard], label: 'App / Accounts / Payments' }
	};
	const diagram = $derived(styles[motif as keyof typeof styles] ?? styles.finance);
</script>

<div class="work-art {motif}">
	<div class="schematic" aria-hidden="true">
		{#each diagram.icons as Icon (Icon)}
			<span><Icon size={30} strokeWidth={1.4} /></span>
		{/each}
	</div>
	<span class="mono">{diagram.label}</span>
</div>
