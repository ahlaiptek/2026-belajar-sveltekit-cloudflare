import { desc, isNotNull } from 'drizzle-orm';
import type { PageServerLoad } from './$types';
import { ensureDbReady } from '../../lib/server/db';
import { guests } from '../../lib/server/db/schema';

export const load: PageServerLoad = async () => {
	const db = await ensureDbReady();
	const rows = await db
		.select()
		.from(guests)
		.where(isNotNull(guests.message))
		.orderBy(desc(guests.id));

	return {
		wishes: rows.filter((g) => Boolean(g.message?.trim()))
	};
};
