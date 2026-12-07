import { error } from '@sveltejs/kit';
import { desc, isNotNull } from 'drizzle-orm';
import type { PageServerLoad } from './$types';
import { ensureDbReady } from '../../lib/server/db';
import { guests } from '../../lib/server/db/schema';

export const load: PageServerLoad = async ({ platform }) => {
	const d1 = platform?.env?.DB;
	if (!d1) {
		throw error(500, 'Binding Cloudflare D1 (DB) tidak ditemukan.');
	}

	const db = await ensureDbReady(d1);
	const rows = await db
		.select()
		.from(guests)
		.where(isNotNull(guests.message))
		.orderBy(desc(guests.id));

	return {
		wishes: rows.filter((g) => Boolean(g.message?.trim()))
	};
};
