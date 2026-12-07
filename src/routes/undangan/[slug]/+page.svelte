<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import {
		CATEGORY_LABELS,
		RSVP_LABELS,
		RSVP_STATUSES,
		SESSION_LABELS
	} from '../../../lib/guest-labels';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>Undangan Pernikahan - {data.guest.name}</title>
</svelte:head>

<section class="page">
	<div class="invitation-card">
		<p class="eyebrow">Undangan Pernikahan</p>
		<p class="kepada">Kepada Yth.</p>
		<h1>{data.guest.name}</h1>

		<div class="details">
			<span>Kategori: <strong>{CATEGORY_LABELS[data.guest.category]}</strong></span>
			<span>Sesi: <strong>{SESSION_LABELS[data.guest.session]}</strong></span>
			<span>Kuota: <strong>{data.guest.pax} Orang</strong></span>
			<span>Status: <strong>{RSVP_LABELS[data.guest.rsvpStatus]}</strong></span>
		</div>

		{#if form?.saved}
			<p class="alert-success">Terima kasih! Konfirmasi kehadiran dan ucapan Anda sudah tersimpan.</p>
		{/if}
		{#if form?.error}
			<p class="alert-error">{form.error}</p>
		{/if}

		<form method="POST" action="?/rsvp" class="rsvp-form" use:enhance>
			<div class="grid-two">
				<label>
					<span>Konfirmasi Kehadiran</span>
					<select name="rsvpStatus" value={data.guest.rsvpStatus}>
						{#each RSVP_STATUSES as status (status)}
							<option value={status}>{RSVP_LABELS[status]}</option>
						{/each}
					</select>
				</label>

				<label>
					<span>Jumlah Hadir (Pax)</span>
					<input type="number" name="pax" min="1" max="20" value={data.guest.pax} />
				</label>
			</div>

			<label>
				<span>Ucapan & Doa untuk Mempelai</span>
				<textarea
					name="message"
					rows="3"
					placeholder="Tulis ucapan dan doa terbaik Anda..."
				>{data.guest.message ?? ''}</textarea>
			</label>

			<button type="submit" class="btn-primary">Kirim Konfirmasi & Ucapan</button>
		</form>

		<div class="back-links">
			<a href={resolve('/')}>&larr; Daftar Tamu</a>
			<a href={resolve('/ucapan')}>Lihat Buku Ucapan &rarr;</a>
		</div>
	</div>
</section>

<style>
	.page {
		max-width: 640px;
		width: 100%;
		margin: 1rem auto 2rem;
	}

	.invitation-card {
		background: rgba(255, 255, 255, 0.94);
		border: 1px solid rgba(0, 0, 0, 0.08);
		border-radius: 16px;
		padding: 2rem 1.5rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
		text-align: center;
	}

	.eyebrow {
		margin: 0;
		font-size: 0.8rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--color-theme-1);
	}

	.kepada {
		margin: 0;
		color: #666;
		font-size: 0.95rem;
	}

	h1 {
		margin: 0;
		font-size: 2rem;
	}

	.details {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.6rem 1.2rem;
		font-size: 0.9rem;
		color: #444;
		padding: 0.75rem;
		background: rgba(0, 0, 0, 0.03);
		border-radius: 8px;
	}

	.alert-success {
		margin: 0;
		padding: 0.75rem 1rem;
		border-radius: 8px;
		background: #dcfce7;
		color: #166534;
		font-weight: 600;
	}

	.alert-error {
		margin: 0;
		padding: 0.75rem 1rem;
		border-radius: 8px;
		background: #fee2e2;
		color: #991b1b;
		font-weight: 600;
	}

	.rsvp-form {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		text-align: left;
		margin-top: 0.5rem;
	}

	.grid-two {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
		gap: 0.85rem;
	}

	label {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		font-size: 0.9rem;
		font-weight: 600;
	}

	select,
	input,
	textarea {
		padding: 0.55rem 0.75rem;
		border: 1px solid #ccc;
		border-radius: 6px;
		font: inherit;
		font-weight: 400;
		background: #fff;
	}

	.btn-primary {
		padding: 0.7rem 1.2rem;
		border: none;
		border-radius: 8px;
		background: var(--color-theme-1);
		color: #fff;
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}

	.back-links {
		display: flex;
		justify-content: space-between;
		font-size: 0.88rem;
		font-weight: 600;
		margin-top: 0.5rem;
	}
</style>
