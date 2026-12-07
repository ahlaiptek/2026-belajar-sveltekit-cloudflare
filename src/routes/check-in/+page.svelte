<script lang="ts">
	import { enhance } from '$app/forms';
	import { CATEGORY_LABELS, SESSION_LABELS } from '../../lib/guest-labels';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Check-In Tamu Hari-H</title>
</svelte:head>

<section class="page">
	<div class="header-row">
		<div>
			<h1>Check-In Tamu Hari-H</h1>
			<p class="subtitle">
				Meja penerima tamu — cari nama tamu lalu klik Check-In saat tamu tiba di lokasi.
			</p>
		</div>
		<div class="counter-box">
			<span>Hadir di Lokasi</span>
			<strong>{data.summary.checkedInGuests} / {data.summary.totalGuests} Undangan</strong>
			<small>({data.summary.checkedInPax} / {data.summary.totalPax} Pax)</small>
		</div>
	</div>

	<form method="GET" class="search-bar">
		<input
			type="search"
			name="q"
			value={data.q}
			placeholder="Ketik nama, kode undangan, atau nomor WA..."
			aria-label="Cari tamu check-in"
		/>
		<button type="submit">Cari</button>
	</form>

	<div class="guest-list">
		{#each data.guests as guest (guest.id)}
			<div class="guest-card" class:checked={guest.checkedIn}>
				<div>
					<div class="name">{guest.name}</div>
					<div class="meta">
						{CATEGORY_LABELS[guest.category]} &bull; {SESSION_LABELS[guest.session]} &bull; {guest.pax} Pax
					</div>
				</div>

				<form method="POST" action="?/checkIn" use:enhance>
					<input type="hidden" name="id" value={guest.id} />
					<input type="hidden" name="checkedIn" value={String(!guest.checkedIn)} />
					<button type="submit" class="btn-checkin" class:done={guest.checkedIn}>
						{guest.checkedIn ? 'Sudah Check-In (Batalkan)' : 'Check-In Sekarang'}
					</button>
				</form>
			</div>
		{:else}
			<p class="empty">Tidak ada tamu yang ditemukan.</p>
		{/each}
	</div>
</section>

<style>
	.page {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		padding: 1rem 0 2rem;
	}

	.header-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 1rem;
		flex-wrap: wrap;
	}

	h1 {
		margin: 0;
		text-align: left;
		font-size: 1.75rem;
	}

	.subtitle {
		margin: 0.3rem 0 0;
		color: #555;
	}

	.counter-box {
		background: #fff;
		border: 1px solid rgba(0, 0, 0, 0.1);
		border-radius: 10px;
		padding: 0.75rem 1rem;
		display: flex;
		flex-direction: column;
		align-items: flex-end;
	}

	.counter-box span {
		font-size: 0.78rem;
		color: #555;
	}

	.counter-box strong {
		font-size: 1.15rem;
		color: #166534;
	}

	.search-bar {
		display: flex;
		gap: 0.5rem;
	}

	.search-bar input {
		flex: 1;
		padding: 0.6rem 0.85rem;
		border: 1px solid #ccc;
		border-radius: 8px;
		font: inherit;
		background: #fff;
	}

	.search-bar button {
		padding: 0.6rem 1.2rem;
		border: none;
		border-radius: 8px;
		background: #1f2937;
		color: #fff;
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}

	.guest-list {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.guest-card {
		background: rgba(255, 255, 255, 0.92);
		border: 1px solid rgba(0, 0, 0, 0.08);
		border-radius: 10px;
		padding: 0.9rem 1rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.guest-card.checked {
		background: #f0fdf4;
		border-color: #bbf7d0;
	}

	.name {
		font-weight: 700;
		font-size: 1.05rem;
	}

	.meta {
		font-size: 0.85rem;
		color: #555;
		margin-top: 0.2rem;
	}

	.btn-checkin {
		padding: 0.5rem 1rem;
		border: none;
		border-radius: 6px;
		font: inherit;
		font-size: 0.88rem;
		font-weight: 600;
		cursor: pointer;
		background: var(--color-theme-1);
		color: #fff;
	}

	.btn-checkin.done {
		background: #dcfce7;
		color: #166534;
	}

	.empty {
		text-align: center;
		color: #666;
		padding: 2rem;
	}
</style>
