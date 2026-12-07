import { fail, redirect } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import type { Actions } from './$types';
import { ensureDbReady, slugifyGuestName } from '../../lib/server/db';
import {
	GUEST_CATEGORIES,
	GUEST_SESSIONS,
	RSVP_STATUSES,
	guests,
	type GuestCategory,
	type GuestSession,
	type RsvpStatus
} from '../../lib/server/db/schema';

export const actions: Actions = {
	default: async ({ request, platform }) => {
		const d1 = platform?.env?.DB;
		if (!d1) {
			return fail(500, { error: 'Binding Cloudflare D1 (DB) tidak ditemukan.' });
		}

		const db = await ensureDbReady(d1);
		const formData = await request.formData();

		const name = String(formData.get('name') ?? '').trim();
		const phone = String(formData.get('phone') ?? '').trim() || null;
		const category = String(formData.get('category') ?? 'teman') as GuestCategory;
		const session = String(formData.get('session') ?? 'resepsi_1') as GuestSession;
		const pax = Number(formData.get('pax') ?? 1);
		const rsvpStatus = String(formData.get('rsvpStatus') ?? 'pending') as RsvpStatus;
		const message = String(formData.get('message') ?? '').trim() || null;

		const values = { name, phone: phone ?? '', category, session, pax, rsvpStatus, message: message ?? '' };

		if (name.length < 2) {
			return fail(400, { error: 'Nama tamu minimal 2 karakter.', values });
		}

		if (!GUEST_CATEGORIES.includes(category)) {
			return fail(400, { error: 'Kategori tamu tidak valid.', values });
		}
		if (!GUEST_SESSIONS.includes(session)) {
			return fail(400, { error: 'Sesi acara tidak valid.', values });
		}
		if (!RSVP_STATUSES.includes(rsvpStatus)) {
			return fail(400, { error: 'Status RSVP tidak valid.', values });
		}
		if (!Number.isInteger(pax) || pax < 1 || pax > 20) {
			return fail(400, { error: 'Jumlah tamu (pax) harus antara 1 sampai 20.', values });
		}

		const baseSlug = slugifyGuestName(name) || `tamu-${Date.now()}`;
		const existing = await db.select({ id: guests.id }).from(guests).where(eq(guests.slug, baseSlug));
		const slug = existing.length > 0 ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

		await db.insert(guests).values({
			name,
			slug,
			phone,
			category,
			session,
			pax,
			rsvpStatus,
			checkedIn: false,
			checkedInAt: null,
			message,
			createdAt: new Date().toISOString()
		});

		throw redirect(303, '/');
	}
};
