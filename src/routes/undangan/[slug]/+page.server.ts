import { error, fail } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import type { Actions, PageServerLoad } from './$types';
import { ensureDbReady } from '../../../lib/server/db';
import { RSVP_STATUSES, guests, type RsvpStatus } from '../../../lib/server/db/schema';

export const load: PageServerLoad = async ({ platform, params }) => {
	const d1 = platform?.env?.DB;
	if (!d1) {
		throw error(500, 'Binding Cloudflare D1 (DB) tidak ditemukan.');
	}

	const db = await ensureDbReady(d1);
	const [guest] = await db.select().from(guests).where(eq(guests.slug, params.slug));

	if (!guest) {
		throw error(404, 'Undangan tamu tidak ditemukan.');
	}

	return { guest };
};

export const actions: Actions = {
	rsvp: async ({ request, platform, params }) => {
		const d1 = platform?.env?.DB;
		if (!d1) return fail(500, { error: 'Binding D1 tidak tersedia.' });

		const db = await ensureDbReady(d1);
		const formData = await request.formData();

		const rsvpStatus = String(formData.get('rsvpStatus') ?? 'pending') as RsvpStatus;
		const pax = Number(formData.get('pax') ?? 1);
		const message = String(formData.get('message') ?? '').trim() || null;

		if (!RSVP_STATUSES.includes(rsvpStatus)) {
			return fail(400, { error: 'Status RSVP tidak valid.' });
		}
		if (!Number.isInteger(pax) || pax < 1 || pax > 20) {
			return fail(400, { error: 'Jumlah tamu harus antara 1 sampai 20.' });
		}

		await db
			.update(guests)
			.set({ rsvpStatus, pax, message })
			.where(eq(guests.slug, params.slug));

		return { saved: true };
	}
};
