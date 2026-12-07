import type { NewGuest } from './schema';

export function getInitialGuestSeed(): NewGuest[] {
	const now = new Date().toISOString();

	return [
		{
			name: 'Bapak H. Ahmad Fauzi & Ibu',
			slug: 'bapak-h-ahmad-fauzi',
			phone: '081234567890',
			category: 'keluarga',
			session: 'akad',
			pax: 2,
			rsvpStatus: 'hadir',
			checkedIn: true,
			checkedInAt: now,
			message: 'Semoga menjadi keluarga sakinah, mawaddah, warahmah.',
			createdAt: now
		},
		{
			name: 'Rina Kusuma Wardani',
			slug: 'rina-kusuma-wardani',
			phone: '081298765432',
			category: 'teman',
			session: 'resepsi_1',
			pax: 2,
			rsvpStatus: 'hadir',
			checkedIn: false,
			checkedInAt: null,
			message: 'Selamat menempuh hidup baru! InsyaAllah datang tepat waktu.',
			createdAt: now
		},
		{
			name: 'Dimas Pratama Putra',
			slug: 'dimas-pratama-putra',
			phone: '085611223344',
			category: 'rekan_kerja',
			session: 'resepsi_1',
			pax: 1,
			rsvpStatus: 'pending',
			checkedIn: false,
			checkedInAt: null,
			message: null,
			createdAt: now
		},
		{
			name: 'Ibu Dra. Siti Aminah',
			slug: 'ibu-dra-siti-aminah',
			phone: '081344556677',
			category: 'vip',
			session: 'akad',
			pax: 2,
			rsvpStatus: 'hadir',
			checkedIn: false,
			checkedInAt: null,
			message: 'Barakallahu lakuma wa baraka alaikuma.',
			createdAt: now
		},
		{
			name: 'Andi Wijaya',
			slug: 'andi-wijaya',
			phone: '087899887766',
			category: 'teman',
			session: 'resepsi_2',
			pax: 2,
			rsvpStatus: 'tidak_hadir',
			checkedIn: false,
			checkedInAt: null,
			message: 'Mohon maaf belum bisa hadir karena dinas luar kota. Doa terbaik untuk kalian!',
			createdAt: now
		},
		{
			name: 'Keluarga Besar Bani Sulaiman',
			slug: 'keluarga-besar-bani-sulaiman',
			phone: '081122334455',
			category: 'keluarga',
			session: 'resepsi_2',
			pax: 4,
			rsvpStatus: 'pending',
			checkedIn: false,
			checkedInAt: null,
			message: null,
			createdAt: now
		}
	];
}
