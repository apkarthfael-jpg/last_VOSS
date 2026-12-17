import React from 'react';
import {
  CalendarClock,
  CheckCircle2,
  CreditCard,
  Eye,
  History,
  LogIn,
  LogOut,
  MoreHorizontal,
  Percent,
  Printer,
  Send,
  Ticket,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  calculateNights,
  formatIndonesianShortDate,
  formatRupiah,
  getNetTotal,
  getRemainingBalance,
} from '../data/reservations';
import { Reservation, ReservationStatus } from '../types/reservation';

interface ReservationCardProps {
  reservation: Reservation;
  onDetail: (r: Reservation) => void;
  onOpenPayment: (r: Reservation, autoCheckIn?: boolean) => void;
  onOpenDiscount: (r: Reservation) => void;
  onOpenReschedule: (r: Reservation) => void;
  onToggleCheckStatus: (r: Reservation) => void;
  onOpenTicket: (r: Reservation, mode: 'ticket' | 'receipt') => void;
  onSendWhatsApp: (r: Reservation) => void;
  onCancel: (r: Reservation) => void;
  onDelete: (r: Reservation) => void;
}

const STATUS_STYLE: Record<
  ReservationStatus,
  { text: string; label: string }
> = {
  Terkonfirmasi: {
    text: 'text-[#1D4ED8]',
    label: 'Terkonfirmasi',
  },
  'Check-in': {
    text: 'text-[#047857]',
    label: 'Check-in',
  },
  'Check-out': {
    text: 'text-[#475569]',
    label: 'Check-out',
  },
  'Pending Reschedule': {
    text: 'text-[#B45309]',
    label: 'Reschedule',
  },
  Dibatalkan: {
    text: 'text-[#B91C1C]',
    label: 'Batal',
  },
};

export const ReservationCard: React.FC<ReservationCardProps> = ({
  reservation,
  onDetail,
  onOpenPayment,
  onOpenDiscount,
  onOpenReschedule,
  onToggleCheckStatus,
  onOpenTicket,
  onSendWhatsApp,
  onCancel,
  onDelete,
}) => {
  const [moreOpen, setMoreOpen] = React.useState(false);

  const netTotal = getNetTotal(reservation);
  const remaining = getRemainingBalance(reservation);
  const nights = calculateNights(
    reservation.checkInDate,
    reservation.checkOutDate
  );
  const paidPercent =
    netTotal > 0
      ? Math.min(100, Math.round((reservation.dpAmount / netTotal) * 100))
      : 100;
  const isPaid = remaining === 0;
  const statusInfo = STATUS_STYLE[reservation.status];

  const shortCheckIn = formatIndonesianShortDate(reservation.checkInDate).replace(
    ' 2026',
    ''
  );
  const shortCheckOut = formatIndonesianShortDate(
    reservation.checkOutDate
  ).replace(' 2026', '');

  return (
    <article className="bg-white border border-[#E0E9F6] rounded-2xl p-3.5 flex flex-col justify-between shadow-[0_2px_10px_rgba(12,34,88,0.04)] hover:shadow-[0_6px_18px_rgba(29,78,216,0.09)] hover:border-[#93B8F3] transition-all duration-150">
      <div>
        {/* Top Row: Code Anchor + Status + Menu */}
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#EEF4FC]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2 py-0.5 rounded-md bg-[#1D4ED8] text-white font-mono-tabular text-[11px] font-bold shrink-0">
              #{reservation.bookingCode}
            </span>
            <div className="flex items-center gap-1 min-w-0">
              <CheckCircle2 className={`w-3 h-3 shrink-0 ${statusInfo.text}`} />
              <span
                className={`text-[11px] font-semibold truncate ${statusInfo.text}`}
              >
                {statusInfo.label}
              </span>
            </div>
          </div>

          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-label="Aksi lainnya"
              className="inline-flex items-center justify-center w-6 h-6 rounded-md text-[#647DA6] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>

            {moreOpen && (
              <div
                onMouseLeave={() => setMoreOpen(false)}
                className="absolute right-0 top-full mt-1 w-44 bg-white border border-[#DCE7F5] rounded-xl shadow-xl z-30 py-1.5"
              >
                {reservation.status !== 'Dibatalkan' && !isPaid && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenPayment(reservation, false);
                      setMoreOpen(false);
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs text-[#1D4ED8] font-semibold hover:bg-[#EFF6FF] flex items-center gap-2"
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Terima Bayar</span>
                  </button>
                )}
                {reservation.status !== 'Dibatalkan' && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenDiscount(reservation);
                      setMoreOpen(false);
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs text-[#344B73] hover:bg-[#F4F8FE] flex items-center gap-2"
                  >
                    <Percent className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    <span>Terapkan Diskon</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onOpenReschedule(reservation);
                    setMoreOpen(false);
                  }}
                  className="w-full px-3.5 py-2 text-left text-xs text-[#344B73] hover:bg-[#F4F8FE] flex items-center gap-2"
                >
                  <CalendarClock className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  <span>Reschedule Jadwal</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenTicket(reservation, 'receipt');
                    setMoreOpen(false);
                  }}
                  className="w-full px-3.5 py-2 text-left text-xs text-[#344B73] hover:bg-[#F4F8FE] flex items-center gap-2"
                >
                  <Printer className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  <span>Cetak Struk</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDetail(reservation);
                    setMoreOpen(false);
                  }}
                  className="w-full px-3.5 py-2 text-left text-xs text-[#344B73] hover:bg-[#F4F8FE] flex items-center gap-2"
                >
                  <History className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  <span>Riwayat Aktivitas</span>
                </button>
                {reservation.status !== 'Dibatalkan' && (
                  <button
                    type="button"
                    onClick={() => {
                      onCancel(reservation);
                      setMoreOpen(false);
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs text-[#B45309] hover:bg-[#FFFBEB] flex items-center gap-2"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Batalkan Reservasi</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onDelete(reservation);
                    setMoreOpen(false);
                  }}
                  className="w-full px-3.5 py-2 text-left text-xs text-[#DC2626] hover:bg-[#FEF2F2] flex items-center gap-2"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Hapus Data</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Guest Identity & Unit Meta */}
        <div className="pt-2.5 pb-2.5 space-y-1">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-[13px] font-bold text-[#0B1F4B] truncate">
              {reservation.guestName}
            </h3>
            <span className="text-[11px] font-semibold text-[#1D4ED8] whitespace-nowrap shrink-0">
              {reservation.kavling}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 text-[11px] text-[#647DA6]">
            <span className="font-mono-tabular truncate">
              {reservation.guestPhone}
            </span>
            <span className="whitespace-nowrap shrink-0">
              {reservation.guestCount} Tamu
            </span>
          </div>

          <div className="pt-1 flex items-center justify-between gap-2 text-[11px] text-[#344B73] tabular-nums">
            <span className="font-semibold">
              {shortCheckIn} → {shortCheckOut} ({nights}M)
            </span>
            <span className="font-mono-tabular text-[#647DA6]">
              QRIS {reservation.qrisCode}
            </span>
          </div>

          <div
            className="text-[11px] text-[#4C658C] truncate"
            title={reservation.packageName}
          >
            {reservation.packageName}
          </div>
        </div>

        {/* Compact Financial Progress Strip */}
        <div className="rounded-xl bg-[#F5F8FE] px-2.5 py-2 space-y-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-bold text-[#0B1F4B] font-mono-tabular">
              {formatRupiah(netTotal)}
            </span>
            {isPaid ? (
              <span className="text-[11px] font-semibold text-[#047857]">
                Lunas
              </span>
            ) : (
              <span className="text-[11px] font-semibold text-[#B45309] font-mono-tabular">
                -{formatRupiah(remaining)}
              </span>
            )}
          </div>

          <div className="w-full h-1.5 bg-[#DCE7F7] rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                isPaid ? 'bg-[#059669]' : 'bg-[#1D4ED8]'
              }`}
              style={{ width: `${paidPercent}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[10px] text-[#647DA6] font-mono-tabular">
            <span>DP {formatRupiah(reservation.dpAmount)}</span>
            <span>{paidPercent}%</span>
          </div>
        </div>
      </div>

      {/* Compact Action Footer (Fits comfortably at ~260px card width) */}
      <div className="pt-2.5 mt-2.5 border-t border-[#EEF4FC] flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1 min-w-0">
          {reservation.status !== 'Dibatalkan' && !isPaid ? (
            <>
              <button
                type="button"
                onClick={() => onOpenPayment(reservation, true)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
              >
                <CheckCircle2 className="w-3 h-3" />
                <span>Lunas</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenPayment(reservation, false)}
                title="Terima Pembayaran"
                className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-[11px] font-semibold bg-[#EFF6FF] text-[#1D4ED8] border border-[#C7DDFC] hover:bg-[#DBEAFE] transition-colors whitespace-nowrap shrink-0"
              >
                <CreditCard className="w-3 h-3" />
                <span>Bayar</span>
              </button>
            </>
          ) : reservation.status === 'Terkonfirmasi' ? (
            <button
              type="button"
              onClick={() => onToggleCheckStatus(reservation)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
            >
              <LogIn className="w-3 h-3" />
              <span>Check-in</span>
            </button>
          ) : reservation.status === 'Check-in' ? (
            <button
              type="button"
              onClick={() => onToggleCheckStatus(reservation)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#0B235A] text-white hover:bg-[#123788] transition-colors whitespace-nowrap shrink-0"
            >
              <LogOut className="w-3 h-3" />
              <span>Check-out</span>
            </button>
          ) : reservation.status === 'Pending Reschedule' ? (
            <button
              type="button"
              onClick={() => onOpenReschedule(reservation)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#EFF6FF] text-[#1D4ED8] border border-[#C7DDFC] hover:bg-[#DBEAFE] transition-colors whitespace-nowrap shrink-0"
            >
              <CalendarClock className="w-3 h-3" />
              <span>Jadwal</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onDetail(reservation)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#F4F8FE] text-[#344B73] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
            >
              <Eye className="w-3 h-3" />
              <span>Lihat</span>
            </button>
          )}
        </div>

        {/* Quick Icon Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onDetail(reservation)}
            title="Detail & Riwayat"
            aria-label="Detail reservasi"
            className="inline-flex items-center justify-center w-7 h-7 rounded-lg border border-[#E0E9F6] text-[#4C658C] hover:border-[#93B8F3] hover:text-[#1D4ED8] hover:bg-[#F4F8FE] transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onOpenTicket(reservation, 'ticket')}
            title="Buka E-Tiket"
            aria-label="Buka E-Tiket"
            className="inline-flex items-center justify-center w-7 h-7 rounded-lg border border-[#E0E9F6] text-[#4C658C] hover:border-[#93B8F3] hover:text-[#1D4ED8] hover:bg-[#F4F8FE] transition-colors"
          >
            <Ticket className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onSendWhatsApp(reservation)}
            title="Kirim Tiket via WhatsApp"
            aria-label="Kirim WhatsApp"
            className="inline-flex items-center justify-center w-7 h-7 rounded-lg border border-[#C7DDFC] bg-[#EFF6FF] text-[#1D4ED8] hover:bg-[#DBEAFE] transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
