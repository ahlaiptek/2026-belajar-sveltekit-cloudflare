import { env } from 'cloudflare:workers';
import { count } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/d1';
import * as schema from './schema';
import { getInitialGuestSeed } from './seed';

const CREATE_GUESTS_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS guests (
	id integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	name text NOT NULL,
	slug text NOT NULL UNIQUE,
	phone text,
	category text DEFAULT 'teman' NOT NULL,
	session text DEFAULT 'resepsi_1' NOT NULL,
	pax integer DEFAULT 1 NOT NULL,
	rsvp_status text DEFAULT 'pending' NOT NULL,
	checked_in integer DEFAULT 0 NOT NULL,
	checked_in_at text,
	message text,
	created_at text NOT NULL
)
`.trim();

const initializedD1 = new WeakSet<D1Database>();

export function getD1(): D1Database {
	if (!env?.DB) {
		throw new Error('Binding Cloudflare D1 (DB) tidak ditemukan.');
	}
	return env.DB;
}

export function getDb(d1: D1Database = getD1()) {
	return drizzle(d1, { schema });
}

/**
 * Ensures the `guests` table exists in Cloudflare D1 and seeds initial sample
 * wedding guests if the table is empty. Safe to call on every request.
 */
export async function ensureDbReady(d1: D1Database = getD1()) {
	const db = getDb(d1);

	if (!initializedD1.has(d1)) {
		await d1.prepare(CREATE_GUESTS_TABLE_SQL).run();

		const [{ total }] = await db.select({ total: count() }).from(schema.guests);
		if (total === 0) {
			await db.insert(schema.guests).values(getInitialGuestSeed());
		}

		initializedD1.add(d1);
	}

	return db;
}

export function slugifyGuestName(name: string): string {
	return name
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9\s-]/g, '')
		.replace(/\s+/g, '-')
		.replace(/-+/g, '-');
}
