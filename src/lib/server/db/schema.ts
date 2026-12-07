import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import {
	GUEST_CATEGORIES,
	GUEST_SESSIONS,
	RSVP_STATUSES,
	type GuestCategory,
	type GuestSession,
	type RsvpStatus
} from '../../guest-labels';

export { GUEST_CATEGORIES, GUEST_SESSIONS, RSVP_STATUSES };
export type { GuestCategory, GuestSession, RsvpStatus };

export const guests = sqliteTable('guests', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	name: text('name').notNull(),
	slug: text('slug').notNull().unique(),
	phone: text('phone'),
	category: text('category', { enum: GUEST_CATEGORIES }).notNull().default('teman'),
	session: text('session', { enum: GUEST_SESSIONS }).notNull().default('resepsi_1'),
	pax: integer('pax').notNull().default(1),
	rsvpStatus: text('rsvp_status', { enum: RSVP_STATUSES }).notNull().default('pending'),
	checkedIn: integer('checked_in', { mode: 'boolean' }).notNull().default(false),
	checkedInAt: text('checked_in_at'),
	message: text('message'),
	createdAt: text('created_at').notNull()
});

export type Guest = typeof guests.$inferSelect;
export type NewGuest = typeof guests.$inferInsert;
