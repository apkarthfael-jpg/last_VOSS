import React from 'react';
import {
  CalendarClock,
  CheckCircle2,
  CreditCard,
  Percent,
  Printer,
  Send,
  X,
} from 'lucide-react';
import {
  calculateNights,
  formatIndonesianShortDate,
  formatRupiah,
  getNetTotal,
  getRemainingBalance,
  KAVLING_CATALOG,
  PACKAGES_LIST,
} from '../data/reservations';
import { PaymentMethod, Reservation } from '../types/reservation';

/* 1. CREATE RESERVATION MODAL */
interface CreateModalProps {
  initialKavling?: string;
  onClose: () => void;
  onCreate: (payload: {
    guestName: string;
    guestPhone: string;
    guestCount: number;
    kavlingCode: string;
    packageName: string;
    checkInDate: string;
    checkOutDate: string;
    dpAmount: number;
    notes: string;
  }) => void;
}

export const CreateReservationModal: React.FC<CreateModalProps> = ({
  initialKavling,
  onClose,
  onCreate,
}) => {
  const [guestName, setGuestName] = React.useState('');
  const [guestPhone, setGuestPhone] = React.useState('');
  const [guestCount, setGuestCount] = React.useState(4);
  const [kavlingCode, setKavlingCode] = React.useState(
    initialKavling || KAVLING_CATALOG[0].code
  );
  const [packageName, setPackageName] = React.useState(PACKAGES_LIST[0].name);
  const [checkInDate, setCheckInDate] = React.useState('2026-12-13');
  const [checkOutDate, setCheckOutDate] = React.useState('2026-12-15');
  const [dpAmount, setDpAmount] = React.useState(950000);
  const [notes, setNotes] = React.useState('');

  const selectedPkg =
    PACKAGES_LIST.find((p) => p.name === packageName) || PACKAGES_LIST[0];
  const nights = calculateNights(checkInDate, checkOutDate);
  const estimatedTotal = selectedPkg.defaultPrice * nights;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestPhone.trim()) return;
    onCreate({
      guestName: guestName.trim().toUpperCase(),
      guestPhone: guestPhone.trim(),
      guestCount,
      kavlingCode,
      packageName,
      checkInDate,
      checkOutDate,
      dpAmount: Math.min(dpAmount, estimatedTotal),
      notes: notes.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4">
      <div className="bg-white border border-[#DCE7F5] rounded-2xl w-full max-w-lg shadow-xl overflow-hidden">
        <div className="px-6 py-4 bg-[#1D4ED8] text-white flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold">Buat Reservasi Baru</h2>
            <p className="text-xs text-blue-100">
              Tambahkan jadwal menginap ke unit kavling Rengganis
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#1E335A] mb-1">
                Nama Tamu
              </label>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Contoh: ANDI WIJAYA"
                className="w-full px-3 py-2 text-sm border border-[#DCE7F5] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E335A] mb-1">
                No. WhatsApp / HP
              </label>
              <input
                type="text"
                required
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                placeholder="0812-xxxx-xxxx"
                className="w-full px-3 py-2 text-sm border border-[#DCE7F5] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#1E335A] mb-1">
                Kavling / Unit
              </label>
              <select
                value={kavlingCode}
                onChange={(e) => setKavlingCode(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#DCE7F5] rounded-lg bg-white focus:outline-none focus:border-[#1D4ED8]"
              >
                {KAVLING_CATALOG.map((k) => (
                  <option key={k.code} value={k.code}>
                    {k.code} ({k.spot})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E335A] mb-1">
                Paket Wisata
              </label>
              <select
                value={packageName}
                onChange={(e) => setPackageName(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#DCE7F5] rounded-lg bg-white focus:outline-none focus:border-[#1D4ED8]"
              >
                {PACKAGES_LIST.map((p) => (
                  <option key={p.name} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#1E335A] mb-1">
                Check-in
              </label>
              <input
                type="date"
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#DCE7F5] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E335A] mb-1">
                Check-out
              </label>
              <input
                type="date"
                value={checkOutDate}
                min={checkInDate}
                onChange={(e) => setCheckOutDate(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#DCE7F5] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E335A] mb-1">
                Jumlah Tamu
              </label>
              <input
                type="number"
                min={1}
                max={20}
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value) || 1)}
                className="w-full px-3 py-2 text-sm border border-[#DCE7F5] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F4F8FE] border border-[#D4E3F8] flex items-center justify-between">
            <div>
              <div className="text-xs text-[#4C658C]">
                Estimasi Total ({nights} Malam)
              </div>
              <div className="text-base font-bold text-[#1D4ED8] font-mono-tabular">
                {formatRupiah(estimatedTotal)}
              </div>
            </div>
            <div className="w-44">
              <label className="block text-[11px] font-semibold text-[#1E335A] mb-1">
                DP Awal (Rp)
              </label>
              <input
                type="number"
                min={0}
                max={estimatedTotal}
                step={50000}
                value={dpAmount}
                onChange={(e) => setDpAmount(Number(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 text-sm font-mono-tabular border border-[#DCE7F5] rounded-lg bg-white focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1E335A] mb-1">
              Catatan Tambahan
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Permintaan khusus tamu..."
              className="w-full px-3 py-2 text-sm border border-[#DCE7F5] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-[#4C658C] border border-[#DCE7F5] hover:bg-[#F4F8FE]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#1D4ED8] text-white hover:bg-[#1E40AF]"
            >
              Simpan Reservasi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* 2. PAYMENT & DISCOUNT MODAL */
interface PaymentModalProps {
  reservation: Reservation;
  mode: 'payment' | 'discount';
  autoCheckInDefault?: boolean;
  onClose: () => void;
  onSubmitPayment: (
    reservationId: string,
    amount: number,
    method: PaymentMethod,
    autoCheckIn: boolean
  ) => void;
  onSubmitDiscount: (reservationId: string, discountAmount: number) => void;
}

export const PaymentOrDiscountModal: React.FC<PaymentModalProps> = ({
  reservation,
  mode,
  autoCheckInDefault = false,
  onClose,
  onSubmitPayment,
  onSubmitDiscount,
}) => {
  const remaining = getRemainingBalance(reservation);
  const [amount, setAmount] = React.useState(remaining);
  const [method, setMethod] = React.useState<PaymentMethod>('QRIS');
  const [autoCheckIn, setAutoCheckIn] = React.useState(autoCheckInDefault);
  const [discount, setDiscount] = React.useState(reservation.discountAmount);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'payment') {
      if (amount <= 0) return;
      onSubmitPayment(reservation.id, amount, method, autoCheckIn);
    } else {
      onSubmitDiscount(reservation.id, Math.max(0, discount));
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4">
      <div className="bg-white border border-[#DCE7F5] rounded-2xl w-full max-w-md shadow-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#EEF4FC] flex items-center justify-between bg-[#F8FBFF]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center">
              {mode === 'payment' ? (
                <CreditCard className="w-4 h-4" />
              ) : (
                <Percent className="w-4 h-4" />
              )}
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#0F1E3D]">
                {mode === 'payment'
                  ? `Terima Pembayaran #${reservation.bookingCode}`
                  : `Terapkan Diskon #${reservation.bookingCode}`}
              </h2>
              <p className="text-xs text-[#647DA6]">{reservation.guestName}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg text-[#647DA6] hover:bg-[#EFF6FF] flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="p-3.5 rounded-xl bg-[#F4F8FE] border border-[#D4E3F8] space-y-1 text-xs">
            <div className="flex justify-between text-[#4C658C]">
              <span>Total Nett</span>
              <span className="font-mono-tabular font-semibold text-[#0F1E3D]">
                {formatRupiah(getNetTotal(reservation))}
              </span>
            </div>
            <div className="flex justify-between text-[#4C658C]">
              <span>Sudah Dibayar (DP)</span>
              <span className="font-mono-tabular font-semibold text-[#047857]">
                {formatRupiah(reservation.dpAmount)}
              </span>
            </div>
            <div className="flex justify-between pt-1 border-t border-[#DCE7F5] font-semibold text-[#1D4ED8]">
              <span>Sisa Tagihan</span>
              <span className="font-mono-tabular">{formatRupiah(remaining)}</span>
            </div>
          </div>

          {mode === 'payment' ? (
            <>
              <div>
                <label className="block text-xs font-semibold text-[#1E335A] mb-1">
                  Nominal Pembayaran (Rp)
                </label>
                <input
                  type="number"
                  min={1000}
                  max={remaining}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm font-mono-tabular border border-[#DCE7F5] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                />
                <div className="mt-1.5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setAmount(remaining)}
                    className="text-[11px] font-semibold text-[#1D4ED8] hover:underline"
                  >
                    Isi Penuh ({formatRupiah(remaining)})
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E335A] mb-1">
                  Metode Pembayaran
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['QRIS', 'Transfer BCA', 'Tunai', 'Kartu Debit'] as PaymentMethod[]).map(
                    (m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMethod(m)}
                        className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                          method === m
                            ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]'
                            : 'bg-white border-[#DCE7F5] text-[#4C658C] hover:border-[#93B8F3]'
                        }`}
                      >
                        {m}
                      </button>
                    )
                  )}
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-xs text-[#1E335A] cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={autoCheckIn}
                  onChange={(e) => setAutoCheckIn(e.target.checked)}
                  className="w-4 h-4 accent-[#1D4ED8] rounded"
                />
                <span>Langsung ubah status tamu menjadi Check-in</span>
              </label>
            </>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-[#1E335A] mb-1">
                Total Potongan Diskon (Rp)
              </label>
              <input
                type="number"
                min={0}
                max={reservation.totalAmount}
                step={25000}
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm font-mono-tabular border border-[#DCE7F5] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
          )}

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-[#4C658C] border border-[#DCE7F5] hover:bg-[#F4F8FE]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#1D4ED8] text-white hover:bg-[#1E40AF]"
            >
              {mode === 'payment' ? 'Konfirmasi Pembayaran' : 'Simpan Diskon'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* 3. RESCHEDULE MODAL */
interface RescheduleModalProps {
  reservation: Reservation;
  onClose: () => void;
  onSubmit: (
    reservationId: string,
    checkInDate: string,
    checkOutDate: string,
    kavlingCode: string
  ) => void;
}

export const RescheduleModal: React.FC<RescheduleModalProps> = ({
  reservation,
  onClose,
  onSubmit,
}) => {
  const [checkInDate, setCheckInDate] = React.useState(reservation.checkInDate);
  const [checkOutDate, setCheckOutDate] = React.useState(
    reservation.checkOutDate
  );
  const [kavlingCode, setKavlingCode] = React.useState(reservation.kavling);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(reservation.id, checkInDate, checkOutDate, kavlingCode);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4">
      <div className="bg-white border border-[#DCE7F5] rounded-2xl w-full max-w-md shadow-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#EEF4FC] flex items-center justify-between bg-[#F8FBFF]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center">
              <CalendarClock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#0F1E3D]">
                Reschedule Jadwal #{reservation.bookingCode}
              </h2>
              <p className="text-xs text-[#647DA6]">{reservation.guestName}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg text-[#647DA6] hover:bg-[#EFF6FF] flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1E335A] mb-1">
              Unit Kavling
            </label>
            <select
              value={kavlingCode}
              onChange={(e) => setKavlingCode(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#DCE7F5] rounded-lg bg-white focus:outline-none focus:border-[#1D4ED8]"
            >
              {KAVLING_CATALOG.map((k) => (
                <option key={k.code} value={k.code}>
                  {k.code} ({k.spot})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1E335A] mb-1">
                Check-in Baru
              </label>
              <input
                type="date"
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#DCE7F5] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E335A] mb-1">
                Check-out Baru
              </label>
              <input
                type="date"
                value={checkOutDate}
                min={checkInDate}
                onChange={(e) => setCheckOutDate(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#DCE7F5] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-[#4C658C] border border-[#DCE7F5] hover:bg-[#F4F8FE]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#1D4ED8] text-white hover:bg-[#1E40AF]"
            >
              Setujui &amp; Simpan Jadwal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* 4. DETAIL & AUDIT HISTORY DRAWER */
interface DetailDrawerProps {
  reservation: Reservation;
  onClose: () => void;
  onOpenPayment: (r: Reservation) => void;
  onOpenTicket: (r: Reservation, mode: 'ticket' | 'receipt') => void;
}

export const DetailDrawer: React.FC<DetailDrawerProps> = ({
  reservation,
  onClose,
  onOpenPayment,
  onOpenTicket,
}) => {
  const remaining = getRemainingBalance(reservation);
  const netTotal = getNetTotal(reservation);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[1px] flex justify-end">
      <div className="bg-white w-full max-w-md h-full border-l border-[#DCE7F5] shadow-2xl flex flex-col">
        <div className="px-6 py-4 bg-gradient-to-r from-[#0A2563] to-[#1D4ED8] text-white flex items-center justify-between">
          <div>
            <div className="text-xs text-blue-100 font-mono-tabular">
              Reservasi #{reservation.bookingCode} · QRIS {reservation.qrisCode}
            </div>
            <h2 className="text-base font-bold mt-0.5">
              {reservation.guestName}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail"
            className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Guest & Kavling Summary */}
          <div className="space-y-2 text-xs">
            <h3 className="text-xs font-bold text-[#0F1E3D]">
              Informasi Tamu &amp; Unit
            </h3>
            <div className="bg-[#F4F8FE] border border-[#DCE7F5] rounded-xl p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-[#647DA6]">No. HP</span>
                <span className="font-mono-tabular font-semibold text-[#0F1E3D]">
                  {reservation.guestPhone}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#647DA6]">Kavling</span>
                <span className="font-semibold text-[#1D4ED8]">
                  {reservation.kavling} ({reservation.lahan})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#647DA6]">Paket</span>
                <span className="font-semibold text-[#0F1E3D]">
                  {reservation.packageName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#647DA6]">Tanggal</span>
                <span className="font-semibold text-[#0F1E3D] tabular-nums">
                  {formatIndonesianShortDate(reservation.checkInDate)} →{' '}
                  {formatIndonesianShortDate(reservation.checkOutDate)}
                </span>
              </div>
            </div>
          </div>

          {/* Payment Breakdown */}
          <div className="space-y-2 text-xs">
            <h3 className="text-xs font-bold text-[#0F1E3D]">
              Riwayat Pembayaran ({reservation.paymentHistory.length})
            </h3>
            <div className="border border-[#DCE7F5] rounded-xl divide-y divide-[#EEF4FC]">
              {reservation.paymentHistory.map((p) => (
                <div
                  key={p.id}
                  className="px-4 py-3 flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="font-semibold text-[#0F1E3D]">
                      {p.note} ({p.method})
                    </div>
                    <div className="text-[11px] text-[#647DA6]">{p.date}</div>
                  </div>
                  <div className="font-mono-tabular font-bold text-[#047857]">
                    +{formatRupiah(p.amount)}
                  </div>
                </div>
              ))}
              <div className="px-4 py-3 bg-[#F8FBFF] flex items-center justify-between font-semibold">
                <span className="text-[#4C658C]">
                  Total {formatRupiah(netTotal)} · Sisa Tagihan
                </span>
                <span
                  className={`font-mono-tabular ${
                    remaining === 0 ? 'text-[#047857]' : 'text-[#B45309]'
                  }`}
                >
                  {remaining === 0 ? 'Lunas' : formatRupiah(remaining)}
                </span>
              </div>
            </div>
          </div>

          {/* Audit Timeline */}
          <div className="space-y-2 text-xs">
            <h3 className="text-xs font-bold text-[#0F1E3D]">
              Log Aktivitas Reservasi
            </h3>
            <div className="space-y-3 border-l border-[#DCE7F5] pl-4 ml-1">
              {reservation.auditLog.map((log) => (
                <div key={log.id}>
                  <div className="font-semibold text-[#0F1E3D]">
                    {log.action}
                  </div>
                  <div className="text-[#4C658C] mt-0.5">{log.detail}</div>
                  <div className="text-[11px] text-[#647DA6] mt-0.5">
                    {log.timestamp} · {log.actor}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-[#DCE7F5] bg-[#F8FBFF] flex items-center gap-2">
          {remaining > 0 && reservation.status !== 'Dibatalkan' && (
            <button
              type="button"
              onClick={() => onOpenPayment(reservation)}
              className="flex-1 py-2.5 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold hover:bg-[#1E40AF]"
            >
              Terima Pelunasan
            </button>
          )}
          <button
            type="button"
            onClick={() => onOpenTicket(reservation, 'ticket')}
            className="flex-1 py-2.5 rounded-lg bg-white border border-[#DCE7F5] text-[#1D4ED8] text-xs font-semibold hover:bg-[#EFF6FF]"
          >
            Buka E-Tiket VOSS
          </button>
        </div>
      </div>
    </div>
  );
};

/* 5. BRANDED VOSS E-TICKET & RECEIPT MODAL */
interface TicketModalProps {
  reservation: Reservation;
  mode: 'ticket' | 'receipt';
  branchName: string;
  onClose: () => void;
  onSendWhatsApp: (r: Reservation) => void;
}

export const TicketModal: React.FC<TicketModalProps> = ({
  reservation,
  mode,
  branchName,
  onClose,
  onSendWhatsApp,
}) => {
  const remaining = getRemainingBalance(reservation);
  const netTotal = getNetTotal(reservation);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[1px] flex items-center justify-center p-4">
      <div className="bg-white border border-[#DCE7F5] rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
        {/* Royal Blue Header displaying the white + cyan VOSS Logo */}
        <div className="px-6 py-5 bg-gradient-to-br from-[#0A2563] via-[#103A96] to-[#1D4ED8] text-white flex items-center justify-between">
          <img
            src="/assets/aistudio/logo-voss_042fd097.png"
            alt="VOSS Virtual One-Stop System"
            referrerPolicy="no-referrer"
            className="h-11 w-auto object-contain"
          />
          <div className="text-right">
            <div className="text-[11px] text-blue-100">
              {mode === 'ticket' ? 'E-Tiket Resmi' : 'Struk Pembayaran'}
            </div>
            <div className="font-mono-tabular text-base font-bold">
              #{reservation.bookingCode}
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-dashed border-[#CBD8EC]">
            <div>
              <div className="text-xs text-[#647DA6]">{branchName}</div>
              <h3 className="text-lg font-bold text-[#0F1E3D]">
                {reservation.guestName}
              </h3>
              <div className="text-xs text-[#4C658C] mt-0.5 font-mono-tabular">
                {reservation.guestPhone} · {reservation.guestCount} Tamu
              </div>
            </div>

            {/* Crisp SVG QR Code Matrix for Verification */}
            <div className="p-2 rounded-lg border border-[#DCE7F5] bg-[#F8FBFF] shrink-0">
              <svg
                width="56"
                height="56"
                viewBox="0 0 28 28"
                aria-label="QR Tiket"
                className="text-[#0F244D]"
              >
                <rect x="2" y="2" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="2" />
                <rect x="5" y="5" width="2" height="2" fill="currentColor" />
                <rect x="18" y="2" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="2" />
                <rect x="21" y="5" width="2" height="2" fill="currentColor" />
                <rect x="2" y="18" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="2" />
                <rect x="5" y="21" width="2" height="2" fill="currentColor" />
                <rect x="12" y="4" width="2" height="4" fill="currentColor" />
                <rect x="12" y="12" width="4" height="4" fill="#1D4ED8" />
                <rect x="18" y="13" width="3" height="2" fill="currentColor" />
                <rect x="23" y="12" width="3" height="5" fill="currentColor" />
                <rect x="13" y="20" width="5" height="2" fill="currentColor" />
                <rect x="20" y="19" width="6" height="6" fill="currentColor" />
              </svg>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-[#647DA6]">Unit Kavling</span>
              <span className="font-bold text-[#1D4ED8]">
                {reservation.kavling} ({reservation.spot})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#647DA6]">Paket</span>
              <span className="font-semibold text-[#0F1E3D]">
                {reservation.packageName}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#647DA6]">Check-in → Check-out</span>
              <span className="font-semibold text-[#0F1E3D] tabular-nums">
                {formatIndonesianShortDate(reservation.checkInDate)} →{' '}
                {formatIndonesianShortDate(reservation.checkOutDate)}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#EEF4FC]">
              <span className="text-[#647DA6]">Total Biaya</span>
              <span className="font-mono-tabular font-bold text-[#0F1E3D]">
                {formatRupiah(netTotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#647DA6]">Telah Dibayar</span>
              <span className="font-mono-tabular font-semibold text-[#047857]">
                {formatRupiah(reservation.dpAmount)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#647DA6]">Status Pembayaran</span>
              <span
                className={`font-mono-tabular font-bold inline-flex items-center gap-1 ${
                  remaining === 0 ? 'text-[#047857]' : 'text-[#B45309]'
                }`}
              >
                {remaining === 0 ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" /> LUNAS
                  </>
                ) : (
                  `SISA ${formatRupiah(remaining)}`
                )}
              </span>
            </div>
          </div>

          <div className="pt-3 flex items-center gap-2 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-[#DCE7F5] text-xs font-semibold text-[#1E335A] hover:bg-[#F4F8FE]"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak</span>
            </button>
            <button
              type="button"
              onClick={() => onSendWhatsApp(reservation)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold hover:bg-[#1E40AF]"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Kirim WA</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2.5 rounded-lg text-xs font-semibold text-[#647DA6] hover:bg-[#F4F8FE]"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
