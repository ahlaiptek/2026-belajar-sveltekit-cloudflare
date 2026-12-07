<script lang="ts">
	import { resolve } from '$app/paths';
	import { CATEGORY_LABELS, RSVP_LABELS } from '../../lib/guest-labels';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Buku Ucapan & Doa Tamu</title>
</svelte:head>

<section class="page">
	<h1>Buku Ucapan & Doa</h1>
	<p class="subtitle">Kumpulan doa dan ucapan hangat dari para tamu undangan.</p>

	{#if data.wishes.length === 0}
		<p class="empty">Belum ada ucapan yang masuk.</p>
	{:else}
		<div class="wishes-grid">
			{#each data.wishes as wish (wish.id)}
				<article class="wish-card">
					<p class="wish-text">"{wish.message}"</p>
					<div class="wish-footer">
						<div>
							<strong>{wish.name}</strong>
							<span class="meta">
								{CATEGORY_LABELS[wish.category]} &bull; {RSVP_LABELS[wish.rsvpStatus]}
							</span>
						</div>
						<a href={resolve('/undangan/[slug]', { slug: wish.slug })} class="link">Lihat Undangan</a>
					</div>
				</article>
			{/each}
		</div>
	{/if}
</section>

<style>
	.page {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		padding: 1rem 0 2rem;
	}

	h1 {
		margin: 0;
		text-align: left;
		font-size: 1.75rem;
	}

	.subtitle {
		margin: 0;
		color: #555;
	}

	.wishes-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
		gap: 1rem;
	}

	.wish-card {
		background: rgba(255, 255, 255, 0.92);
		border: 1px solid rgba(0, 0, 0, 0.08);
		border-radius: 12px;
		padding: 1.1rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.9rem;
	}

	.wish-text {
		margin: 0;
		font-style: italic;
		line-height: 1.5;
		color: #222;
	}

	.wish-footer {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		gap: 0.5rem;
		border-top: 1px solid rgba(0, 0, 0, 0.06);
		padding-top: 0.75rem;
	}

	.wish-footer strong {
		display: block;
		font-size: 0.95rem;
	}

	.meta {
		font-size: 0.8rem;
		color: #666;
	}

	.link {
		font-size: 0.82rem;
		font-weight: 600;
		white-space: nowrap;
	}

	.empty {
		text-align: center;
		padding: 2rem;
		color: #666;
	}
</style>
