<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import {
		CATEGORY_LABELS,
		GUEST_CATEGORIES,
		GUEST_SESSIONS,
		RSVP_LABELS,
		RSVP_STATUSES,
		SESSION_LABELS
	} from '../../lib/guest-labels';
	import type { PageProps } from './$types';

	type FormValues = {
		name?: string;
		phone?: string;
		category?: string;
		session?: string;
		pax?: number;
		rsvpStatus?: string;
		message?: string;
	};

	let { form }: PageProps = $props();
	const values = $derived((form as { values?: FormValues } | null)?.values);
</script>

<svelte:head>
	<title>Tambah Tamu Undangan</title>
</svelte:head>

<section class="page">
	<div class="header-row">
		<h1>Tambah Tamu Undangan</h1>
		<a class="btn-back" href={resolve('/')}>&larr; Kembali ke Daftar</a>
	</div>

	{#if form?.error}
		<p class="alert-error">{form.error}</p>
	{/if}

	<form method="POST" class="card-form" use:enhance>
		<label>
			<span>Nama Tamu *</span>
			<input
				type="text"
				name="name"
				required
				minlength="2"
				value={values?.name ?? ''}
				placeholder="Contoh: Budi Santoso & Keluarga"
			/>
		</label>

		<label>
			<span>Nomor WhatsApp / Telepon</span>
			<input
				type="tel"
				name="phone"
				value={values?.phone ?? ''}
				placeholder="Contoh: 081234567890"
			/>
		</label>

		<div class="grid-two">
			<label>
				<span>Kategori</span>
				<select name="category" value={values?.category ?? 'teman'}>
					{#each GUEST_CATEGORIES as cat (cat)}
						<option value={cat}>{CATEGORY_LABELS[cat]}</option>
					{/each}
				</select>
			</label>

			<label>
				<span>Sesi Acara</span>
				<select name="session" value={values?.session ?? 'resepsi_1'}>
					{#each GUEST_SESSIONS as ses (ses)}
						<option value={ses}>{SESSION_LABELS[ses]}</option>
					{/each}
				</select>
			</label>
		</div>

		<div class="grid-two">
			<label>
				<span>Jumlah Orang (Pax)</span>
				<input
					type="number"
					name="pax"
					min="1"
					max="20"
					value={values?.pax ?? 1}
				/>
			</label>

			<label>
				<span>Status RSVP Awal</span>
				<select name="rsvpStatus" value={values?.rsvpStatus ?? 'pending'}>
					{#each RSVP_STATUSES as status (status)}
						<option value={status}>{RSVP_LABELS[status]}</option>
					{/each}
				</select>
			</label>
		</div>

		<label>
			<span>Catatan / Ucapan Awal (Opsional)</span>
			<textarea
				name="message"
				rows="3"
				placeholder="Catatan khusus atau doa dari tamu..."
			>{values?.message ?? ''}</textarea>
		</label>

		<div class="form-actions">
			<button type="submit" class="btn-primary">Simpan Tamu</button>
		</div>
	</form>
</section>

<style>
	.page {
		max-width: 640px;
		width: 100%;
		margin: 1rem auto 2rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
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
		font-size: 1.65rem;
		text-align: left;
	}

	.btn-back {
		font-size: 0.9rem;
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

	.card-form {
		background: rgba(255, 255, 255, 0.9);
		border: 1px solid rgba(0, 0, 0, 0.08);
		border-radius: 12px;
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	label {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		font-size: 0.9rem;
		font-weight: 600;
	}

	input,
	select,
	textarea {
		padding: 0.55rem 0.75rem;
		border: 1px solid #ccc;
		border-radius: 6px;
		font: inherit;
		font-weight: 400;
		background: #fff;
	}

	.grid-two {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
		gap: 0.9rem;
	}

	.form-actions {
		display: flex;
		justify-content: flex-end;
	}

	.btn-primary {
		padding: 0.6rem 1.2rem;
		border: none;
		border-radius: 6px;
		background: var(--color-theme-1);
		color: #fff;
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}
</style>
