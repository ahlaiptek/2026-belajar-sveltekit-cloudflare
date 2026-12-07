import { error, fail } from '@sveltejs/kit';
import { asc, eq, like, or } from 'drizzle-orm';
import type { Actions, PageServerLoad } from './$types';
import { ensureDbReady } from '../../lib/server/db';
import { guests } from '../../lib/server/db/schema';

export const load: PageServerLoad = async ({ platform, url }) => {
	const d1 = platform?.env?.DB;
	if (!d1) {
		throw error(500, 'Binding Cloudflare D1 (DB) tidak ditemukan.');
	}

	const db = await ensureDbReady(d1);
	const q = url.searchParams.get('q')?.trim() ?? '';

	const list = q
		? await db
				.select()
				.from(guests)
				.where(or(like(guests.name, `%${q}%`), like(guests.slug, `%${q}%`), like(guests.phone, `%${q}%`)))
				.orderBy(asc(guests.checkedIn), asc(guests.name))
		: await db.select().from(guests).orderBy(asc(guests.checkedIn), asc(guests.name));

	const allGuests = q ? await db.select().from(guests) : list;

	return {
		guests: list,
		q,
		summary: {
			checkedInGuests: allGuests.filter((g) => g.checkedIn).length,
			totalGuests: allGuests.length,
			checkedInPax: allGuests.filter((g) => g.checkedIn).reduce((sum, g) => sum + g.pax, 0),
			totalPax: allGuests.reduce((sum, g) => sum + g.pax, 0)
		}
	};
};

export const actions: Actions = {
	checkIn: async ({ request, platform }) => {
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
				checkedInAt: nextState ? new Date().toISOString() : null,
				...(nextState ? { rsvpStatus: 'hadir' as const } : {})
			})
			.where(eq(guests.id, id));

		return { success: true };
	}
};
