import { UnitInfo, Transaction, Budget, Donor, DonationEvent, AppNotification, ZiswafRecord, FoundationOfficial, FoundationDivision, SystemUser, FoundationSettings, BankAccount, Branch } from '../types';

export const UNITS_DATA: UnitInfo[] = [
  {
    id: 'masjid',
    name: 'Masjid Al Bilad',
    shortName: 'Masjid',
    description: 'Pusat dakwah, kegiatan ibadah jamaah, kotak amal Jumat, dan santunan sosial.',
    leader: 'Ust. H. Ahmad Fauzi, Lc.',
    iconName: 'Building2',
    color: 'emerald',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200'
  },
  {
    id: 'tk',
    name: 'TK Islam Al Bilad',
    shortName: 'TK Islam',
    description: 'Pendidikan anak usia dini berbasis Al-Quran, karakter Islami, dan bermain edukatif.',
    leader: 'Ibu Siti Aminah, S.Pd.',
    iconName: 'GraduationCap',
    color: 'amber',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200'
  },
  {
    id: 'pesantren',
    name: 'Pesantren Islam Al Bilad',
    shortName: 'Pesantren',
    description: 'Pesantren tahfidz dan kitabi santri mukim, pembinaan kader ulama muda.',
    leader: 'K.H. M. Zulfikar Al-Hafizh',
    iconName: 'BookOpen',
    color: 'indigo',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200'
  },
  {
    id: 'yayasan',
    name: 'Yayasan Pusat Al Bilad',
    shortName: 'Yayasan Pusat',
    description: 'Pengelolaan manajerial umum, wakaf strategis, dan dana lintas unit yayasan.',
    leader: 'Dr. Ir. H. M. Ridwan, M.M.',
    iconName: 'ShieldCheck',
    color: 'teal',
    badgeColor: 'bg-teal-100 text-teal-800 border-teal-200'
  }
];

export const INITIAL_FOUNDATION_SETTINGS: FoundationSettings = {
  name: 'Yayasan Masjid Al Bilad',
  tagline: 'Pusat Peradaban, Pendidikan Islam, dan Pemberdayaan Ummat yang Amanah & Transparan',
  address: 'Jl. Raya Al Bilad No. 45, Komplek Islamic Center, Jakarta Selatan',
  phone: '021-78901234',
  email: 'sekretariat@albilad.or.id',
  website: 'www.albilad.or.id',
  establishedYear: '2010',
  vision: 'Terwujudnya lembaga Islam terpadu yang mandiri, unggul dalam pembentukan generasi Qurani, serta transparan dalam tata kelola keuangan umat.'
};

export const INITIAL_OFFICIALS: FoundationOfficial[] = [
  { id: 'OFF-01', position: 'Ketua Pembina Yayasan', name: 'Dr. H. M. Ihsan Al-Makky, M.A.', phone: '081122334455', unit: 'yayasan' },
  { id: 'OFF-02', position: 'Ketua Yayasan Pusat', name: 'Dr. Ir. H. M. Ridwan, M.M.', phone: '081234567890', unit: 'yayasan' },
  { id: 'OFF-03', position: 'Bendahara Umum Yayasan', name: 'Hj. Fatimah Zahra, S.E.', phone: '087811223344', unit: 'yayasan' },
  { id: 'OFF-04', position: 'Ketua / Pengurus Masjid', name: 'Ust. H. Ahmad Fauzi, Lc.', phone: '081399887766', unit: 'masjid' },
  { id: 'OFF-05', position: 'Kepala Sekolah TK Islam', name: 'Ibu Siti Aminah, S.Pd.', phone: '085644332211', unit: 'tk' },
  { id: 'OFF-06', position: 'Pimpinan Pesantren Islam', name: 'K.H. M. Zulfikar Al-Hafizh', phone: '081988776655', unit: 'pesantren' }
];

export const INITIAL_DIVISIONS: FoundationDivision[] = [
  { id: 'DIV-01', unit: 'masjid', code: 'MSJ-DKW', name: 'Divisi Dakwah & Peribadatan', head: 'Ust. H. Abdullah Syahid, Lc.', description: 'Mengelola jadwal imam rawatib, khatib Jumat, kajian rutin, dan phbi.' },
  { id: 'DIV-02', unit: 'masjid', code: 'MSJ-SOS', name: 'Divisi Sosial, ZISWAF & Santunan', head: 'H. Lukman Hakim', description: 'Pengumpulan kotak amal, penyaluran zakat, infaq, shadaqah, dan santunan yatim.' },
  { id: 'DIV-03', unit: 'masjid', code: 'MSJ-SAR', name: 'Divisi Sarana, Kebersihan & Pemeliharaan', head: 'Bapak Suryanto', description: 'Perawatan gedung masjid, sound system, kebersihan karpet, dan kelistrikan.' },
  { id: 'DIV-04', unit: 'tk', code: 'TK-KUR', name: 'Divisi Kurikulum & Tahfidz TK', head: 'Ibu Nur Aisyah, S.Pd.I.', description: 'Pengembangan kurikulum PAUD Islami, metode tilawati, dan kegiatan manasik.' },
  { id: 'DIV-05', unit: 'pesantren', code: 'PST-TAH', name: 'Divisi Tahfidz & Kitab Kuning', head: 'Ust. Muhammad Zaid, S.Th.I.', description: 'Pembinaan hafalan Al-Quran santri mukim dan pengajaran kitab-kitab turats.' },
  { id: 'DIV-06', unit: 'pesantren', code: 'PST-LOG', name: 'Divisi Logistik & Dapur Santri', head: 'Ibu Hj. Mariam', description: 'Pengelolaan dapur umum, logistik beras, dan kesehatan santri mukim.' }
];

export const INITIAL_DONATION_EVENTS: DonationEvent[] = [
  {
    id: 'EVT-01',
    title: 'Wakaf Perluasan Lahan Parkir & Teras Masjid',
    unit: 'masjid',
    targetAmount: 150000000,
    collectedAmount: 85500000,
    startDate: '2026-11-01',
    endDate: '2027-02-28',
    status: 'Aktif',
    description: 'Pengadaan lahan seluas 200m2 di sisi timur masjid untuk area parkir jamaah dan perluasan teras.'
  },
  {
    id: 'EVT-02',
    title: 'Santunan Akbar 100 Anak Yatim & Dhuafa',
    unit: 'masjid',
    targetAmount: 50000000,
    collectedAmount: 42000000,
    startDate: '2026-12-01',
    endDate: '2026-12-31',
    status: 'Aktif',
    description: 'Program berbagi kebahagiaan akhir tahun bagi anak yatim dan dhuafa di sekitar Komplek Al Bilad.'
  },
  {
    id: 'EVT-03',
    title: 'Pengadaan Alat Peraga Edukatif (APE) Outdoor TK',
    unit: 'tk',
    targetAmount: 25000000,
    collectedAmount: 25000000,
    startDate: '2026-10-01',
    endDate: '2026-11-30',
    status: 'Selesai',
    description: 'Peremajaan fasilitas bermain anak outdor TK Islam Al Bilad demi kenyamanan dan motorik siswa.'
  },
  {
    id: 'EVT-04',
    title: 'Pembangunan Asrama Santri Tahfidz Putra',
    unit: 'pesantren',
    targetAmount: 300000000,
    collectedAmount: 115000000,
    startDate: '2026-12-10',
    endDate: '2027-06-30',
    status: 'Aktif',
    description: 'Pembangunan gedung asrama 2 lantai untuk menampung tambahan 80 santri mukim baru.'
  }
];

export const INITIAL_USERS: SystemUser[] = [
  { id: 'USR-01', name: 'Dr. Ir. H. M. Ridwan, M.M.', email: 'ridwan@albilad.or.id', role: 'Super Admin', unit: 'yayasan', status: 'Aktif' },
  { id: 'USR-02', name: 'Hj. Fatimah Zahra, S.E.', email: 'fatimah@albilad.or.id', role: 'Super Admin', unit: 'yayasan', status: 'Aktif' },
  { id: 'USR-03', name: 'Ust. H. Ahmad Fauzi, Lc.', email: 'ahmad.fauzi@albilad.or.id', role: 'Bendahara Masjid', unit: 'masjid', status: 'Aktif' },
  { id: 'USR-04', name: 'Siti Nuraini, S.Pd.', email: 'tk@albilad.or.id', role: 'Bendahara TK', unit: 'tk', status: 'Aktif' },
  { id: 'USR-05', name: 'Muhammad Ihsan, S.Ak.', email: 'pesantren@albilad.or.id', role: 'Bendahara Pesantren', unit: 'pesantren', status: 'Aktif' }
];

export const INCOME_CATEGORIES = {
  masjid: [
    'Kotak Amal Jumat',
    'Infaq Shadaqah Harian',
    'Donatur Tetap Masjid',
    'Wakaf Tunai',
    'Zakat Maal / Fitrah',
    'Persewaan Aula / Fasilitas',
    'Lain-lain Masjid'
  ],
  tk: [
    'SPP Bulanan Siswa TK',
    'Uang Pendaftaran / Masuk',
    'Seragam & Buku Pelajaran',
    'Donasi Orang Tua / Komite',
    'Bantuan Operasional Sekolah (BOS)',
    'Lain-lain TK'
  ],
  pesantren: [
    'SPP / Syahriyah Santri Mukim',
    'Uang Masuk / Gedung Pesantren',
    'Infaq Makan Santri',
    'Donatur Pesantren & Dermawan',
    'Hasil Usaha Pondok (Pertanian/Kantin)',
    'Lain-lain Pesantren'
  ],
  yayasan: [
    'Hibah / Donasi Yayasan Pusat',
    'Hasil Pengembangan Aset Wakaf',
    'Subsidi Silang Unit',
    'Lain-lain Yayasan'
  ]
};

export const EXPENSE_CATEGORIES = {
  masjid: [
    'Honor Imam & Muadzin',
    'Operasional Listrik & Air',
    'Kebersihan & Perawatan Gedung',
    'Kegiatan Dakwah & PHBI',
    'Santunan Anak Yatim & Dhuafa',
    'Konsumsi Tamu & Kajian',
    'Lain-lain Masjid'
  ],
  tk: [
    'Honorarium Guru & Staf TK',
    'Alat Peraga & Buku Edukasi',
    'Listrik, Air & Internet TK',
    'Perawatan Gedung & Kelas',
    'Kegiatan Ekstrakurikuler / Manasik',
    'Lain-lain TK'
  ],
  pesantren: [
    'Honorarium Ustadz & Pengasuh',
    'Konsumsi & Beras Santri',
    'Listrik, Air & Gas Pesantren',
    'Kesehatan & Obat-obatan Santri',
    'Perbaikan Asrama & Kitab',
    'Lain-lain Pesantren'
  ],
  yayasan: [
    'Administrasi & Kesekretariatan',
    'Audit & Legalitas Yayasan',
    'Pengembangan Sarana Terpadu',
    'Lain-lain Yayasan'
  ]
};

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'TRX-2026-001',
    unit: 'masjid',
    type: 'in',
    date: '2026-12-01',
    amount: 8500000,
    category: 'Kotak Amal Jumat',
    description: 'Penerimaan kotak amal shalat Jumat pekan ke-1 Desember',
    donorOrRecipient: 'Jamaah Masjid Al Bilad',
    paymentMethod: 'Tunai',
    receiptNumber: 'REC-MSJ-001'
  },
  {
    id: 'TRX-2026-002',
    unit: 'tk',
    type: 'in',
    date: '2026-12-02',
    amount: 14200000,
    category: 'SPP Bulanan Siswa TK',
    description: 'Pembayaran SPP siswa TK bulan Desember 2026 (71 siswa)',
    donorOrRecipient: 'Wali Murid TK Al Bilad',
    paymentMethod: 'Transfer Bank',
    receiptNumber: 'REC-TK-045'
  },
  {
    id: 'TRX-2026-003',
    unit: 'pesantren',
    type: 'in',
    date: '2026-12-03',
    amount: 28500000,
    category: 'SPP / Syahriyah Santri Mukim',
    description: 'Syahriyah santri mukim putra & putri bulan Desember',
    donorOrRecipient: 'Wali Santri Pesantren',
    paymentMethod: 'Transfer Bank',
    receiptNumber: 'REC-PST-102'
  },
  {
    id: 'TRX-2026-004',
    unit: 'masjid',
    type: 'out',
    date: '2026-12-05',
    amount: 4500000,
    category: 'Honor Imam & Muadzin',
    description: 'Pembayaran honorarium imam rawatib & muadzin bulan November',
    donorOrRecipient: 'Pengurus Masjid',
    paymentMethod: 'Transfer Bank',
    receiptNumber: 'OUT-MSJ-012'
  },
  {
    id: 'TRX-2026-005',
    unit: 'pesantren',
    type: 'out',
    date: '2026-12-06',
    amount: 9200000,
    category: 'Konsumsi & Beras Santri',
    description: 'Pembelian 3 kwintal beras & bahan logistik dapur santri',
    donorOrRecipient: 'Toko Sembako Berkah',
    paymentMethod: 'Transfer Bank',
    receiptNumber: 'OUT-PST-034'
  },
  {
    id: 'TRX-2026-006',
    unit: 'tk',
    type: 'out',
    date: '2026-12-07',
    amount: 12000000,
    category: 'Honorarium Guru & Staf TK',
    description: 'Gaji bulanan 6 guru dan 2 tenaga kependidikan TK Al Bilad',
    donorOrRecipient: 'Guru & Karyawan TK',
    paymentMethod: 'Transfer Bank',
    receiptNumber: 'OUT-TK-009'
  },
  {
    id: 'TRX-2026-007',
    unit: 'masjid',
    type: 'in',
    date: '2026-12-08',
    amount: 12500000,
    category: 'Wakaf Tunai',
    description: 'Wakaf perluasan lahan parkir masjid dari H. Sudirman',
    donorOrRecipient: 'H. Sudirman & Keluarga',
    paymentMethod: 'Transfer Bank',
    receiptNumber: 'REC-MSJ-002'
  },
  {
    id: 'TRX-2026-008',
    unit: 'masjid',
    type: 'out',
    date: '2026-12-10',
    amount: 2300000,
    category: 'Operasional Listrik & Air',
    description: 'Tagihan listrik PLN & PDAM Komplek Masjid Al Bilad',
    donorOrRecipient: 'PLN & PDAM',
    paymentMethod: 'QRIS',
    receiptNumber: 'OUT-MSJ-013'
  },
  {
    id: 'TRX-2026-009',
    unit: 'yayasan',
    type: 'in',
    date: '2026-12-12',
    amount: 50000000,
    category: 'Hibah / Donasi Yayasan Pusat',
    description: 'Bantuan operasional tahunan dari Yayasan Dermawan Nusantara',
    donorOrRecipient: 'Yayasan Dermawan Nusantara',
    paymentMethod: 'Transfer Bank',
    receiptNumber: 'REC-YYS-001'
  },
  {
    id: 'TRX-2026-010',
    unit: 'pesantren',
    type: 'out',
    date: '2026-12-14',
    amount: 6500000,
    category: 'Honorarium Ustadz & Pengasuh',
    description: 'Bisyaroh ustadz pengajar kitab kuning & tahfidz',
    donorOrRecipient: 'Dewan Asatidz Pesantren',
    paymentMethod: 'Transfer Bank',
    receiptNumber: 'OUT-PST-035'
  },
  {
    id: 'TRX-2026-011',
    unit: 'masjid',
    type: 'in',
    date: '2026-12-15',
    amount: 9100000,
    category: 'Kotak Amal Jumat',
    description: 'Penerimaan kotak amal shalat Jumat pekan ke-2 Desember',
    donorOrRecipient: 'Jamaah Masjid Al Bilad',
    paymentMethod: 'Tunai',
    receiptNumber: 'REC-MSJ-003'
  },
  {
    id: 'TRX-2026-012',
    unit: 'tk',
    type: 'out',
    date: '2026-12-18',
    amount: 1500000,
    category: 'Alat Peraga & Buku Edukasi',
    description: 'Pembelian APE (Alat Peraga Edukatif) outdoor TK',
    donorOrRecipient: 'CV Mainan Anak Ceria',
    paymentMethod: 'Transfer Bank',
    receiptNumber: 'OUT-TK-010'
  },
  {
    id: 'TRX-2026-013',
    unit: 'pesantren',
    type: 'in',
    date: '2026-12-19',
    amount: 7500000,
    category: 'Infaq Makan Santri',
    description: 'Sumbangan donatur untuk buka puasa sunnah & makan santri',
    donorOrRecipient: 'Hamba Allah (Ibu Nurul)',
    paymentMethod: 'Transfer Bank',
    receiptNumber: 'REC-PST-103'
  },
  {
    id: 'TRX-2026-014',
    unit: 'yayasan',
    type: 'out',
    date: '2026-12-20',
    amount: 3500000,
    category: 'Administrasi & Kesekretariatan',
    description: 'Pengadaan alat tulis kantor & publikasi laporan yayasan',
    donorOrRecipient: 'Toko ATK Sejahtera',
    paymentMethod: 'Tunai',
    receiptNumber: 'OUT-YYS-004'
  }
];

export const INITIAL_BUDGETS: Budget[] = [
  { id: 'BG-01', unit: 'masjid', category: 'Honor Imam & Muadzin', allocated: 5000000, period: '2026-12' },
  { id: 'BG-02', unit: 'masjid', category: 'Operasional Listrik & Air', allocated: 2500000, period: '2026-12' },
  { id: 'BG-03', unit: 'tk', category: 'Honorarium Guru & Staf TK', allocated: 12500000, period: '2026-12' },
  { id: 'BG-04', unit: 'pesantren', category: 'Konsumsi & Beras Santri', allocated: 10000000, period: '2026-12' },
  { id: 'BG-05', unit: 'pesantren', category: 'Honorarium Ustadz & Pengasuh', allocated: 7000000, period: '2026-12' }
];

export const INITIAL_DONORS: Donor[] = [
  { id: 'DNR-01', name: 'H. Sudirman & Keluarga', phone: '081234567890', unit: 'masjid', totalDonated: 25000000, lastDonationDate: '2026-12-08' },
  { id: 'DNR-02', name: 'Yayasan Dermawan Nusantara', phone: '0215557788', unit: 'yayasan', totalDonated: 150000000, lastDonationDate: '2026-12-12' },
  { id: 'DNR-03', name: 'Hamba Allah (Ibu Nurul)', phone: '087811223344', unit: 'pesantren', totalDonated: 12500000, lastDonationDate: '2026-12-19' },
  { id: 'DNR-04', name: 'Dr. H. Bambang Sutrisno', phone: '081199887766', unit: 'masjid', totalDonated: 10000000, lastDonationDate: '2026-11-20' }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'NOTIF-01',
    title: 'Peringatan Anggaran Operasional',
    message: 'Pengeluaran pos Honor Imam & Muadzin masjid sudah mencapai 90% dari RAB bulan ini.',
    date: '2026-12-20',
    read: false,
    type: 'budget'
  },
  {
    id: 'NOTIF-02',
    title: 'Penerimaan Wakaf Baru',
    message: 'Wakaf tunai sebesar Rp12.500.000 telah tercatat untuk perluasan lahan parkir.',
    date: '2026-12-18',
    read: false,
    type: 'transaction'
  },
  {
    id: 'NOTIF-03',
    title: 'Audit Keuangan Bulanan',
    message: 'Laporan BKU Desember 2026 siap diverifikasi dan diekspor oleh bendahara yayasan.',
    date: '2026-12-15',
    read: true,
    type: 'system'
  }
];

export const INITIAL_ZISWAF: ZiswafRecord[] = [
  {
    id: 'ZSW-01',
    type: 'Wakaf',
    unit: 'masjid',
    donorName: 'H. Sudirman & Keluarga',
    amount: 12500000,
    date: '2026-12-08',
    beneficiaryOrPurpose: 'Perluasan Lahan Parkir & Teras Masjid',
    status: 'Diterima'
  },
  {
    id: 'ZSW-02',
    type: 'Zakat',
    unit: 'pesantren',
    donorName: 'Dr. H. Bambang Sutrisno',
    amount: 5000000,
    date: '2026-12-10',
    beneficiaryOrPurpose: 'Distribusi Zakat Maal untuk 25 Santri Dhuafa',
    status: 'Disalurkan'
  },
  {
    id: 'ZSW-03',
    type: 'Infaq',
    unit: 'pesantren',
    donorName: 'Hamba Allah (Ibu Nurul)',
    amount: 7500000,
    date: '2026-12-19',
    beneficiaryOrPurpose: 'Penyediaan Beras & Logistik Dapur Santri',
    status: 'Diterima'
  }
];

export const INITIAL_BANK_ACCOUNTS: BankAccount[] = [
  { id: 'BA-01', unit: 'masjid', bankName: 'Bank Syariah Indonesia (BSI)', accountNumber: '7123456789', accountHolder: 'Masjid Al Bilad' },
  { id: 'BA-02', unit: 'tk', bankName: 'Bank Muamalat', accountNumber: '3123456789', accountHolder: 'TK Islam Al Bilad' },
  { id: 'BA-03', unit: 'pesantren', bankName: 'Bank Syariah Indonesia (BSI)', accountNumber: '7987654321', accountHolder: 'Pesantren Islam Al Bilad' },
  { id: 'BA-04', unit: 'yayasan', bankName: 'Bank Mandiri Syariah', accountNumber: '7001234567', accountHolder: 'Yayasan Pusat Al Bilad' }
];

export const INITIAL_BRANCHES: Branch[] = [
  { id: 'BR-01', name: 'Yayasan Al Bilad Pusat', city: 'Jakarta Selatan', address: 'Jl. Raya Al Bilad No. 45', manager: 'Dr. Ir. H. M. Ridwan, M.M.', status: 'Pusat' },
  { id: 'BR-02', name: 'Cabang Al Bilad Depok', city: 'Depok', address: 'Jl. Margonda Raya No. 12', manager: 'Ust. H. Ibrahim, Lc.', status: 'Cabang Utama' },
  { id: 'BR-03', name: 'Cabang Al Bilad Bogor', city: 'Bogor', address: 'Jl. Pajajaran No. 88', manager: 'Bapak H. Yusuf Kalla', status: 'Cabang Pembantu' }
];

