export const GUEST_CATEGORIES = ['keluarga', 'teman', 'rekan_kerja', 'vip'] as const;
export const GUEST_SESSIONS = ['akad', 'resepsi_1', 'resepsi_2'] as const;
export const RSVP_STATUSES = ['pending', 'hadir', 'tidak_hadir'] as const;

export type GuestCategory = (typeof GUEST_CATEGORIES)[number];
export type GuestSession = (typeof GUEST_SESSIONS)[number];
export type RsvpStatus = (typeof RSVP_STATUSES)[number];

export const CATEGORY_LABELS: Record<GuestCategory, string> = {
	keluarga: 'Keluarga',
	teman: 'Teman',
	rekan_kerja: 'Rekan Kerja',
	vip: 'VIP'
};

export const SESSION_LABELS: Record<GuestSession, string> = {
	akad: 'Akad Nikah',
	resepsi_1: 'Resepsi Sesi 1',
	resepsi_2: 'Resepsi Sesi 2'
};

export const RSVP_LABELS: Record<RsvpStatus, string> = {
	pending: 'Belum Konfirmasi',
	hadir: 'Hadir',
	tidak_hadir: 'Tidak Hadir'
};
