import { error, fail } from '@sveltejs/kit';
import { and, desc, eq, like, or } from 'drizzle-orm';
import type { Actions, PageServerLoad } from './$types';
import { ensureDbReady } from '../lib/server/db';
import {
	GUEST_CATEGORIES,
	RSVP_STATUSES,
	guests,
	type GuestCategory,
	type RsvpStatus
} from '../lib/server/db/schema';

export const load: PageServerLoad = async ({ platform, url }) => {
	const d1 = platform?.env?.DB;
	if (!d1) {
		throw error(500, 'Binding Cloudflare D1 (DB) tidak ditemukan.');
	}

	const db = await ensureDbReady(d1);

	const q = url.searchParams.get('q')?.trim() ?? '';
	const categoryParam = url.searchParams.get('category') ?? 'all';
	const rsvpParam = url.searchParams.get('rsvp') ?? 'all';

	const conditions = [];
	if (q) {
		conditions.push(or(like(guests.name, `%${q}%`), like(guests.phone, `%${q}%`)));
	}
	if (GUEST_CATEGORIES.includes(categoryParam as GuestCategory)) {
		conditions.push(eq(guests.category, categoryParam as GuestCategory));
	}
	if (RSVP_STATUSES.includes(rsvpParam as RsvpStatus)) {
		conditions.push(eq(guests.rsvpStatus, rsvpParam as RsvpStatus));
	}

	const [allGuests, filteredGuests] = await Promise.all([
		db.select().from(guests).orderBy(desc(guests.id)),
		conditions.length > 0
			? db
					.select()
					.from(guests)
					.where(and(...conditions))
					.orderBy(desc(guests.id))
			: db.select().from(guests).orderBy(desc(guests.id))
	]);

	const stats = {
		totalGuests: allGuests.length,
		totalPax: allGuests.reduce((sum, g) => sum + g.pax, 0),
		confirmedHadir: allGuests.filter((g) => g.rsvpStatus === 'hadir').length,
		checkedInCount: allGuests.filter((g) => g.checkedIn).length
	};

	return {
		guests: filteredGuests,
		stats,
		filters: {
			q,
			category: categoryParam,
			rsvp: rsvpParam
		}
	};
};

export const actions: Actions = {
	toggleCheckIn: async ({ request, platform }) => {
		const d1 = platform?.env?.DB;
		if (!d1) return fail(500, { message: 'Binding D1 tidak tersedia.' });

		const db = await ensureDbReady(d1);
		const formData = await request.formData();
		const id = Number(formData.get('id'));
		const nextState = formData.get('checkedIn') === 'true';

		if (!Number.isInteger(id) || id <= 0) {
			return fail(400, { message: 'ID tamu tidak valid.' });
		}

		await db
			.update(guests)
			.set({
				checkedIn: nextState,
				checkedInAt: nextState ? new Date().toISOString() : null
			})
			.where(eq(guests.id, id));

		return { success: true };
	},

	deleteGuest: async ({ request, platform }) => {
		const d1 = platform?.env?.DB;
		if (!d1) return fail(500, { message: 'Binding D1 tidak tersedia.' });

		const db = await ensureDbReady(d1);
		const formData = await request.formData();
		const id = Number(formData.get('id'));

		if (!Number.isInteger(id) || id <= 0) {
			return fail(400, { message: 'ID tamu tidak valid.' });
		}

		await db.delete(guests).where(eq(guests.id, id));
		return { success: true };
	}
};
