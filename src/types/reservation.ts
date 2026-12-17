export type ReservationStatus =
  | 'Terkonfirmasi'
  | 'Check-in'
  | 'Check-out'
  | 'Pending Reschedule'
  | 'Dibatalkan';

export type PaymentMethod = 'QRIS' | 'Transfer BCA' | 'Tunai' | 'Kartu Debit';

export interface PaymentHistoryEntry {
  id: string;
  date: string;
  method: PaymentMethod;
  amount: number;
  note: string;
  operator: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  action: string;
  detail: string;
  actor: string;
}

export interface Reservation {
  id: string;
  bookingCode: string; // e.g. "283"
  qrisCode: string; // 3-digit QRIS suffix e.g. "283"
  guestName: string;
  guestPhone: string;
  guestEmail?: string;
  guestCount: number;
  lahan: string; // e.g. "SAGARA"
  spot: string; // e.g. "Sagara"
  kavling: string; // e.g. "SAGARA 16"
  packageName: string; // e.g. "Tenda V6 (Setup Lengkap)"
  checkInDate: string; // ISO YYYY-MM-DD
  checkOutDate: string; // ISO YYYY-MM-DD
  totalAmount: number;
  dpAmount: number;
  discountAmount: number;
  status: ReservationStatus;
  notes?: string;
  rescheduleReason?: string;
  paymentHistory: PaymentHistoryEntry[];
  auditLog: AuditLogEntry[];
}

export interface KavlingItem {
  code: string;
  lahan: string;
  spot: string;
  capacity: number;
  basePricePerNight: number;
  facilities: string[];
}

export interface StoreBranch {
  id: string;
  name: string;
  category: string;
  location: string;
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  time: string;
  unread: boolean;
  bookingCode?: string;
}

export type ViewMode = 'kalender' | 'list' | 'table';
export type StatusTab = 'semua' | 'pending_reschedule';
export type DatePreset = 'hari_ini' | 'minggu_ini' | 'bulan_ini' | 'custom';
export type CheckFlowFilter =
  | 'semua'
  | 'check_in'
  | 'check_out'
  | 'upcoming_checkin'
  | 'upcoming_checkout';
export type SidebarSection =
  | 'dashboard'
  | 'reservasi'
  | 'scan_qr'
  | 'kavling'
  | 'paket'
  | 'kasir'
  | 'customer'
  | 'keuangan';
