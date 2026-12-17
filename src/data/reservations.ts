import {
  AppNotification,
  KavlingItem,
  Reservation,
  StoreBranch,
} from '../types/reservation';

export const STORE_BRANCHES: StoreBranch[] = [
  {
    id: 'rengganis',
    name: 'Rengganis Campsite',
    category: 'Wisata',
    location: 'Ciwidey, Bandung Selatan',
  },
  {
    id: 'pangrango',
    name: 'Pangrango Glamping',
    category: 'Wisata',
    location: 'Cibodas, Cianjur',
  },
  {
    id: 'kawah-putih',
    name: 'Kawah Putih Pine Park',
    category: 'Wisata',
    location: 'Patuha, Jawa Barat',
  },
];

export const KAVLING_CATALOG: KavlingItem[] = [
  {
    code: 'SAGARA 16',
    lahan: 'SAGARA',
    spot: 'Sagara',
    capacity: 6,
    basePricePerNight: 950000,
    facilities: ['Dek Kayu', 'Listrik 900W', 'Api Unggun'],
  },
  {
    code: 'SAGARA 12',
    lahan: 'SAGARA',
    spot: 'Sagara',
    capacity: 4,
    basePricePerNight: 750000,
    facilities: ['Dek Kayu', 'Listrik 450W'],
  },
  {
    code: 'SAGARA 08',
    lahan: 'SAGARA',
    spot: 'Sagara Sunrise',
    capacity: 6,
    basePricePerNight: 950000,
    facilities: ['View Lembah', 'Listrik 900W', 'Meja Piknik'],
  },
  {
    code: 'PINUS 04',
    lahan: 'PINUS',
    spot: 'Hutan Pinus',
    capacity: 4,
    basePricePerNight: 650000,
    facilities: ['Area Teduh', 'Listrik 450W'],
  },
  {
    code: 'PINUS 09',
    lahan: 'PINUS',
    spot: 'Hutan Pinus',
    capacity: 8,
    basePricePerNight: 1200000,
    facilities: ['Grup Area', 'Listrik 1300W', 'Hammock'],
  },
  {
    code: 'RIVER 02',
    lahan: 'RIVER',
    spot: 'Tepi Sungai',
    capacity: 4,
    basePricePerNight: 850000,
    facilities: ['Akses Sungai', 'Listrik 900W', 'Kamar Mandi Dekat'],
  },
  {
    code: 'RIVER 05',
    lahan: 'RIVER',
    spot: 'Tepi Sungai',
    capacity: 6,
    basePricePerNight: 980000,
    facilities: ['Akses Sungai', 'Listrik 900W', 'Area BBQ'],
  },
];

export const PACKAGES_LIST: { name: string; defaultPrice: number }[] = [
  { name: 'Tenda V6 (Setup Lengkap)', defaultPrice: 950000 },
  { name: 'Glamping Safari Deluxe', defaultPrice: 1250000 },
  { name: 'Tenda Dome 4P + Matras', defaultPrice: 650000 },
  { name: 'Kavling Mandiri (Bawa Tenda)', defaultPrice: 350000 },
  { name: 'Paket Keluarga VIP (8 Orang)', defaultPrice: 1600000 },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'Menunggu Pelunasan #283',
    description: 'MICHAEL (SAGARA 16) memiliki sisa tagihan Rp 950.000.',
    time: '12 menit lalu',
    unread: true,
    bookingCode: '283',
  },
  {
    id: 'notif-2',
    title: 'Permintaan Reschedule #287',
    description: 'Raka Pratama mengajukan perubahan tanggal ke 18 Des 2026.',
    time: '45 menit lalu',
    unread: true,
    bookingCode: '287',
  },
  {
    id: 'notif-3',
    title: 'Upcoming Check-out #279',
    description: 'Nadia Kusuma (RIVER 02) dijadwalkan check-out pukul 12:00 WIB.',
    time: '2 jam lalu',
    unread: true,
    bookingCode: '279',
  },
];

// Reference "today" in the workspace matching the screenshot's context (Minggu, 13 Des 2026)
export const WORKSPACE_TODAY = '2026-12-13';

export const INITIAL_RESERVATIONS: Reservation[] = [
  {
    id: 'res-283',
    bookingCode: '283',
    qrisCode: '283',
    guestName: 'MICHAEL',
    guestPhone: '0812-8842-1190',
    guestEmail: 'michael.tan@email.com',
    guestCount: 5,
    lahan: 'SAGARA',
    spot: 'Sagara',
    kavling: 'SAGARA 16',
    packageName: 'Tenda V6 (Setup Lengkap)',
    checkInDate: '2026-12-13',
    checkOutDate: '2026-12-15',
    totalAmount: 1900000,
    dpAmount: 950000,
    discountAmount: 0,
    status: 'Terkonfirmasi',
    notes: 'Request posisi menghadap lembah timur & tambahan 1 set alat BBQ.',
    paymentHistory: [
      {
        id: 'pay-283-1',
        date: '2026-12-10 14:22',
        method: 'QRIS',
        amount: 950000,
        note: 'DP 50% Reservasi Awal',
        operator: 'Admin Sistem',
      },
    ],
    auditLog: [
      {
        id: 'log-283-1',
        timestamp: '2026-12-10 14:20',
        action: 'Reservasi Dibuat',
        detail: 'Kavling SAGARA 16 · Paket Tenda V6 (Setup Lengkap)',
        actor: 'Admin Sistem',
      },
      {
        id: 'log-283-2',
        timestamp: '2026-12-10 14:22',
        action: 'Pembayaran DP Diterima',
        detail: 'Rp 950.000 via QRIS (Kode 283)',
        actor: 'Sistem QRIS VOSS',
      },
    ],
  },
  {
    id: 'res-279',
    bookingCode: '279',
    qrisCode: '279',
    guestName: 'NADIA KUSUMA',
    guestPhone: '0813-2209-4418',
    guestEmail: 'nadia.kusuma@mail.id',
    guestCount: 4,
    lahan: 'RIVER',
    spot: 'Tepi Sungai',
    kavling: 'RIVER 02',
    packageName: 'Glamping Safari Deluxe',
    checkInDate: '2026-12-11',
    checkOutDate: '2026-12-13',
    totalAmount: 2500000,
    dpAmount: 2500000,
    discountAmount: 0,
    status: 'Check-in',
    notes: 'Sudah check-in pukul 14:15 WIB. Persiapan check-out hari ini.',
    paymentHistory: [
      {
        id: 'pay-279-1',
        date: '2026-12-05 10:12',
        method: 'Transfer BCA',
        amount: 1250000,
        note: 'DP 50%',
        operator: 'Admin Sistem',
      },
      {
        id: 'pay-279-2',
        date: '2026-12-11 14:10',
        method: 'QRIS',
        amount: 1250000,
        note: 'Pelunasan saat Check-in',
        operator: 'Kasir Rengganis',
      },
    ],
    auditLog: [
      {
        id: 'log-279-1',
        timestamp: '2026-12-11 14:15',
        action: 'Status Check-in',
        detail: 'Tamu masuk ke kavling RIVER 02',
        actor: 'Kasir Rengganis',
      },
    ],
  },
  {
    id: 'res-284',
    bookingCode: '284',
    qrisCode: '412',
    guestName: 'DIMAS ARYADIPA',
    guestPhone: '0856-9102-7731',
    guestEmail: 'dimas.aryadipa@studio.id',
    guestCount: 4,
    lahan: 'PINUS',
    spot: 'Hutan Pinus',
    kavling: 'PINUS 04',
    packageName: 'Tenda Dome 4P + Matras',
    checkInDate: '2026-12-13',
    checkOutDate: '2026-12-14',
    totalAmount: 650000,
    dpAmount: 300000,
    discountAmount: 0,
    status: 'Terkonfirmasi',
    notes: 'Datang sore sekitar pukul 16:30 WIB.',
    paymentHistory: [
      {
        id: 'pay-284-1',
        date: '2026-12-11 19:05',
        method: 'QRIS',
        amount: 300000,
        note: 'DP Awal',
        operator: 'Public Order',
      },
    ],
    auditLog: [
      {
        id: 'log-284-1',
        timestamp: '2026-12-11 19:05',
        action: 'Reservasi Online',
        detail: 'Order masuk dari halaman Public Order VOSS',
        actor: 'Sistem VOSS',
      },
    ],
  },
  {
    id: 'res-285',
    bookingCode: '285',
    qrisCode: '518',
    guestName: 'CLARA WIJAYA',
    guestPhone: '0811-7721-9034',
    guestEmail: 'clara.w@company.co.id',
    guestCount: 6,
    lahan: 'SAGARA',
    spot: 'Sagara Sunrise',
    kavling: 'SAGARA 08',
    packageName: 'Tenda V6 (Setup Lengkap)',
    checkInDate: '2026-12-14',
    checkOutDate: '2026-12-16',
    totalAmount: 1900000,
    dpAmount: 1000000,
    discountAmount: 100000,
    status: 'Terkonfirmasi',
    notes: 'Member VOSS Priority — diskon Rp 100.000 diterapkan.',
    paymentHistory: [
      {
        id: 'pay-285-1',
        date: '2026-12-12 09:30',
        method: 'Transfer BCA',
        amount: 1000000,
        note: 'DP Reservasi 2 Malam',
        operator: 'Admin Sistem',
      },
    ],
    auditLog: [
      {
        id: 'log-285-1',
        timestamp: '2026-12-12 09:30',
        action: 'Diskon & DP Dicatat',
        detail: 'Diskon Rp 100.000, DP Rp 1.000.000',
        actor: 'Admin Sistem',
      },
    ],
  },
  {
    id: 'res-286',
    bookingCode: '286',
    qrisCode: '604',
    guestName: 'BAGAS MAHARDIKA',
    guestPhone: '0821-4430-8821',
    guestCount: 8,
    lahan: 'PINUS',
    spot: 'Hutan Pinus',
    kavling: 'PINUS 09',
    packageName: 'Paket Keluarga VIP (8 Orang)',
    checkInDate: '2026-12-14',
    checkOutDate: '2026-12-16',
    totalAmount: 3200000,
    dpAmount: 3200000,
    discountAmount: 0,
    status: 'Terkonfirmasi',
    notes: 'Gathering tim desain Bandung. Sudah lunas.',
    paymentHistory: [
      {
        id: 'pay-286-1',
        date: '2026-12-09 16:40',
        method: 'Transfer BCA',
        amount: 3200000,
        note: 'Pembayaran Penuh',
        operator: 'Admin Sistem',
      },
    ],
    auditLog: [
      {
        id: 'log-286-1',
        timestamp: '2026-12-09 16:40',
        action: 'Pembayaran Lunas',
        detail: 'Rp 3.200.000 via Transfer BCA',
        actor: 'Admin Sistem',
      },
    ],
  },
  {
    id: 'res-287',
    bookingCode: '287',
    qrisCode: '739',
    guestName: 'RAKA PRATAMA',
    guestPhone: '0818-6620-3109',
    guestCount: 3,
    lahan: 'SAGARA',
    spot: 'Sagara',
    kavling: 'SAGARA 12',
    packageName: 'Tenda Dome 4P + Matras',
    checkInDate: '2026-12-15',
    checkOutDate: '2026-12-17',
    totalAmount: 1300000,
    dpAmount: 500000,
    discountAmount: 0,
    status: 'Pending Reschedule',
    rescheduleReason: 'Mengajukan geser tanggal ke 18–20 Des 2026 karena jadwal kerja.',
    notes: 'Menunggu konfirmasi ketersediaan SAGARA 12 untuk akhir pekan depan.',
    paymentHistory: [
      {
        id: 'pay-287-1',
        date: '2026-12-08 11:15',
        method: 'QRIS',
        amount: 500000,
        note: 'DP Reservasi',
        operator: 'Admin Sistem',
      },
    ],
    auditLog: [
      {
        id: 'log-287-1',
        timestamp: '2026-12-12 20:10',
        action: 'Pengajuan Reschedule',
        detail: 'Diminta geser ke 18–20 Des 2026',
        actor: 'Customer Portal',
      },
    ],
  },
  {
    id: 'res-288',
    bookingCode: '288',
    qrisCode: '845',
    guestName: 'FEBRIANTO SANTOSO',
    guestPhone: '0812-3398-5501',
    guestCount: 5,
    lahan: 'RIVER',
    spot: 'Tepi Sungai',
    kavling: 'RIVER 05',
    packageName: 'Tenda V6 (Setup Lengkap)',
    checkInDate: '2026-12-13',
    checkOutDate: '2026-12-15',
    totalAmount: 1960000,
    dpAmount: 1960000,
    discountAmount: 0,
    status: 'Terkonfirmasi',
    notes: 'Membawa 2 anak kecil, mohon kavling bersih dan dekat kamar mandi.',
    paymentHistory: [
      {
        id: 'pay-288-1',
        date: '2026-12-12 13:50',
        method: 'QRIS',
        amount: 1960000,
        note: 'Lunas via QRIS',
        operator: 'Public Order',
      },
    ],
    auditLog: [
      {
        id: 'log-288-1',
        timestamp: '2026-12-12 13:50',
        action: 'Reservasi & Lunas',
        detail: 'Rp 1.960.000 diterima',
        actor: 'Sistem VOSS',
      },
    ],
  },
  {
    id: 'res-289',
    bookingCode: '289',
    qrisCode: '912',
    guestName: 'KEVIN HENDRAWAN',
    guestPhone: '0815-7801-2240',
    guestCount: 4,
    lahan: 'SAGARA',
    spot: 'Sagara Sunrise',
    kavling: 'SAGARA 08',
    packageName: 'Tenda Dome 4P + Matras',
    checkInDate: '2026-12-13',
    checkOutDate: '2026-12-14',
    totalAmount: 750000,
    dpAmount: 350000,
    discountAmount: 0,
    status: 'Check-in',
    notes: 'Check-in lebih awal pukul 13:00 WIB.',
    paymentHistory: [
      {
        id: 'pay-289-1',
        date: '2026-12-12 17:10',
        method: 'Transfer BCA',
        amount: 350000,
        note: 'DP Reservasi',
        operator: 'Admin Sistem',
      },
    ],
    auditLog: [
      {
        id: 'log-289-1',
        timestamp: '2026-12-13 13:05',
        action: 'Status Check-in',
        detail: 'Tamu masuk ke unit SAGARA 08',
        actor: 'Kasir Rengganis',
      },
    ],
  },
  {
    id: 'res-290',
    bookingCode: '290',
    qrisCode: '317',
    guestName: 'PUTRI AYUNINGTYAS',
    guestPhone: '0819-3302-8814',
    guestCount: 6,
    lahan: 'RIVER',
    spot: 'Tepi Sungai',
    kavling: 'RIVER 02',
    packageName: 'Glamping Safari Deluxe',
    checkInDate: '2026-12-14',
    checkOutDate: '2026-12-16',
    totalAmount: 2500000,
    dpAmount: 1250000,
    discountAmount: 0,
    status: 'Terkonfirmasi',
    notes: 'Request extra bed 1 unit.',
    paymentHistory: [
      {
        id: 'pay-290-1',
        date: '2026-12-12 18:20',
        method: 'QRIS',
        amount: 1250000,
        note: 'DP 50%',
        operator: 'Public Order',
      },
    ],
    auditLog: [
      {
        id: 'log-290-1',
        timestamp: '2026-12-12 18:20',
        action: 'Reservasi Dibuat',
        detail: 'Glamping Safari Deluxe · RIVER 02',
        actor: 'Sistem VOSS',
      },
    ],
  },
  {
    id: 'res-291',
    bookingCode: '291',
    qrisCode: '544',
    guestName: 'FARHAN MAULANA',
    guestPhone: '0852-9910-4472',
    guestCount: 2,
    lahan: 'PINUS',
    spot: 'Hutan Pinus',
    kavling: 'PINUS 04',
    packageName: 'Kavling Mandiri (Bawa Tenda)',
    checkInDate: '2026-12-14',
    checkOutDate: '2026-12-15',
    totalAmount: 350000,
    dpAmount: 350000,
    discountAmount: 0,
    status: 'Terkonfirmasi',
    notes: 'Bawa tenda dome pribadi.',
    paymentHistory: [
      {
        id: 'pay-291-1',
        date: '2026-12-13 08:40',
        method: 'QRIS',
        amount: 350000,
        note: 'Lunas Awal',
        operator: 'Public Order',
      },
    ],
    auditLog: [
      {
        id: 'log-291-1',
        timestamp: '2026-12-13 08:40',
        action: 'Reservasi & Lunas',
        detail: 'PINUS 04 · Rp 350.000',
        actor: 'Sistem VOSS',
      },
    ],
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace('IDR', 'Rp')
    .replace(/\u00a0/g, ' ');
}

const HARI_ID = [
  'Minggu',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
];

const BULAN_PENUH_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const BULAN_SINGKAT_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

export function parseLocalISODate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function formatIndonesianFullDate(iso: string): string {
  const d = parseLocalISODate(iso);
  return `${HARI_ID[d.getDay()]}, ${d.getDate()} ${BULAN_PENUH_ID[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatIndonesianShortDate(iso: string): string {
  const d = parseLocalISODate(iso);
  return `${d.getDate()} ${BULAN_SINGKAT_ID[d.getMonth()]} ${d.getFullYear()}`;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = parseLocalISODate(checkIn).getTime();
  const end = parseLocalISODate(checkOut).getTime();
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return Math.max(1, diff);
}

export function getRemainingBalance(r: Reservation): number {
  const net = Math.max(0, r.totalAmount - r.discountAmount);
  return Math.max(0, net - r.dpAmount);
}

export function getNetTotal(r: Reservation): number {
  return Math.max(0, r.totalAmount - r.discountAmount);
}
