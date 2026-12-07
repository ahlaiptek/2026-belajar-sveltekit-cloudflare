<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import {
		CATEGORY_LABELS,
		GUEST_CATEGORIES,
		RSVP_LABELS,
		RSVP_STATUSES,
		SESSION_LABELS
	} from '../lib/guest-labels';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Daftar Tamu Undangan Pernikahan</title>
	<meta name="description" content="Manajemen daftar tamu undangan pernikahan dengan Drizzle & Cloudflare D1" />
</svelte:head>

<section class="page">
	<div class="hero">
		<div>
			<p class="eyebrow">SvelteKit + Drizzle ORM + Cloudflare D1</p>
			<h1>Daftar Tamu Undangan Pernikahan</h1>
			<p class="subtitle">
				Kelola daftar tamu, konfirmasi RSVP, link undangan personal, dan check-in hari-H.
			</p>
		</div>
		<a class="btn-primary" href={resolve('/tambah')}>+ Tambah Tamu</a>
	</div>

	<div class="stats-grid">
		<div class="stat-card">
			<span class="stat-label">Total Undangan</span>
			<strong class="stat-value">{data.stats.totalGuests}</strong>
		</div>
		<div class="stat-card">
			<span class="stat-label">Total Kuota (Pax)</span>
			<strong class="stat-value">{data.stats.totalPax}</strong>
		</div>
		<div class="stat-card">
			<span class="stat-label">Konfirmasi Hadir</span>
			<strong class="stat-value">{data.stats.confirmedHadir}</strong>
		</div>
		<div class="stat-card">
			<span class="stat-label">Sudah Check-In</span>
			<strong class="stat-value">{data.stats.checkedInCount}</strong>
		</div>
	</div>

	<form class="filter-bar" method="GET">
		<input
			type="search"
			name="q"
			value={data.filters.q}
			placeholder="Cari nama atau nomor WA..."
			aria-label="Cari tamu"
		/>

		<select name="category" value={data.filters.category} aria-label="Filter kategori">
			<option value="all">Semua Kategori</option>
			{#each GUEST_CATEGORIES as cat (cat)}
				<option value={cat}>{CATEGORY_LABELS[cat]}</option>
			{/each}
		</select>

		<select name="rsvp" value={data.filters.rsvp} aria-label="Filter status RSVP">
			<option value="all">Semua Status RSVP</option>
			{#each RSVP_STATUSES as status (status)}
				<option value={status}>{RSVP_LABELS[status]}</option>
			{/each}
		</select>

		<button type="submit" class="btn-secondary">Filter</button>
		{#if data.filters.q || data.filters.category !== 'all' || data.filters.rsvp !== 'all'}
			<a class="btn-link" href={resolve('/')}>Reset</a>
		{/if}
	</form>

	{#if data.guests.length === 0}
		<div class="empty-state">
			<p>Belum ada tamu yang cocok dengan filter ini.</p>
			<a class="btn-primary" href={resolve('/tambah')}>Tambah Tamu Baru</a>
		</div>
	{:else}
		<div class="table-wrap">
			<table>
				<thead>
					<tr>
						<th>Nama Tamu</th>
						<th>Kategori</th>
						<th>Sesi</th>
						<th>Pax</th>
						<th>RSVP</th>
						<th>Check-In</th>
						<th>Aksi</th>
					</tr>
				</thead>
				<tbody>
					{#each data.guests as guest (guest.id)}
						<tr>
							<td>
								<div class="guest-name">{guest.name}</div>
								{#if guest.phone}
									<div class="guest-meta">{guest.phone}</div>
								{/if}
							</td>
							<td><span class="badge">{CATEGORY_LABELS[guest.category]}</span></td>
							<td>{SESSION_LABELS[guest.session]}</td>
							<td>{guest.pax}</td>
							<td>
								<span class="badge rsvp-{guest.rsvpStatus}">
									{RSVP_LABELS[guest.rsvpStatus]}
								</span>
							</td>
							<td>
								<form method="POST" action="?/toggleCheckIn" use:enhance>
									<input type="hidden" name="id" value={guest.id} />
									<input type="hidden" name="checkedIn" value={String(!guest.checkedIn)} />
									<button
										type="submit"
										class="btn-toggle"
										class:active={guest.checkedIn}
									>
										{guest.checkedIn ? 'Sudah Hadir' : 'Belum Hadir'}
									</button>
								</form>
							</td>
							<td class="actions-cell">
								<a class="btn-small" href={resolve('/undangan/[slug]', { slug: guest.slug })}>Undangan</a>
								<form method="POST" action="?/deleteGuest" use:enhance>
									<input type="hidden" name="id" value={guest.id} />
									<button type="submit" class="btn-danger">Hapus</button>
								</form>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	{/if}
</section>

<style>
	.page {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		padding: 1rem 0 2rem;
	}

	.hero {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.eyebrow {
		margin: 0 0 0.25rem;
		font-size: 0.8rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--color-theme-1);
	}

	h1 {
		margin: 0;
		text-align: left;
		font-size: 1.9rem;
	}

	.subtitle {
		margin: 0.35rem 0 0;
		color: #555;
	}

	.stats-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
		gap: 0.75rem;
	}

	.stat-card {
		background: rgba(255, 255, 255, 0.85);
		border: 1px solid rgba(0, 0, 0, 0.08);
		border-radius: 10px;
		padding: 0.9rem 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.stat-label {
		font-size: 0.8rem;
		color: #555;
	}

	.stat-value {
		font-size: 1.5rem;
		color: #111;
	}

	.filter-bar {
		display: flex;
		gap: 0.5rem;
		flex-wrap: wrap;
		align-items: center;
		background: rgba(255, 255, 255, 0.75);
		padding: 0.75rem;
		border-radius: 10px;
		border: 1px solid rgba(0, 0, 0, 0.08);
	}

	.filter-bar input,
	.filter-bar select {
		padding: 0.5rem 0.75rem;
		border: 1px solid #ccc;
		border-radius: 6px;
		font: inherit;
		background: #fff;
	}

	.filter-bar input {
		flex: 1;
		min-width: 200px;
	}

	.table-wrap {
		overflow-x: auto;
		background: rgba(255, 255, 255, 0.9);
		border-radius: 10px;
		border: 1px solid rgba(0, 0, 0, 0.08);
	}

	table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.92rem;
	}

	th,
	td {
		padding: 0.75rem 0.9rem;
		text-align: left;
		border-bottom: 1px solid rgba(0, 0, 0, 0.06);
	}

	th {
		font-weight: 700;
		background: rgba(0, 0, 0, 0.03);
	}

	.guest-name {
		font-weight: 600;
	}

	.guest-meta {
		font-size: 0.8rem;
		color: #666;
	}

	.badge {
		display: inline-block;
		padding: 0.2rem 0.55rem;
		border-radius: 999px;
		font-size: 0.78rem;
		background: #eef2ff;
		color: #27306b;
		font-weight: 600;
	}

	.rsvp-hadir {
		background: #dcfce7;
		color: #166534;
	}

	.rsvp-tidak_hadir {
		background: #fee2e2;
		color: #991b1b;
	}

	.rsvp-pending {
		background: #fef3c7;
		color: #92400e;
	}

	.actions-cell {
		display: flex;
		gap: 0.4rem;
		align-items: center;
	}

	.btn-primary,
	.btn-secondary,
	.btn-small,
	.btn-danger,
	.btn-toggle {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0.5rem 0.9rem;
		border-radius: 6px;
		font: inherit;
		font-size: 0.85rem;
		font-weight: 600;
		cursor: pointer;
		border: none;
		text-decoration: none;
	}

	.btn-primary {
		background: var(--color-theme-1);
		color: #fff;
	}

	.btn-secondary {
		background: #1f2937;
		color: #fff;
	}

	.btn-small {
		padding: 0.35rem 0.65rem;
		background: #e5e7eb;
		color: #111;
	}

	.btn-danger {
		padding: 0.35rem 0.65rem;
		background: #fee2e2;
		color: #991b1b;
	}

	.btn-toggle {
		padding: 0.35rem 0.65rem;
		background: #f3f4f6;
		color: #374151;
	}

	.btn-toggle.active {
		background: #16a34a;
		color: #fff;
	}

	.btn-link {
		font-size: 0.85rem;
		padding: 0.4rem 0.6rem;
	}

	.empty-state {
		text-align: center;
		padding: 2.5rem 1rem;
		background: rgba(255, 255, 255, 0.8);
		border-radius: 10px;
		border: 1px dashed #ccc;
	}
</style>
