import React from 'react';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  MapPin,
  Package,
  QrCode,
  Search,
  Tent,
  Users,
} from 'lucide-react';
import {
  formatIndonesianShortDate,
  formatRupiah,
  getNetTotal,
  getRemainingBalance,
  KAVLING_CATALOG,
  PACKAGES_LIST,
  WORKSPACE_TODAY,
} from '../data/reservations';
import { Reservation, SidebarSection } from '../types/reservation';

interface SecondaryViewsProps {
  section: Exclude<SidebarSection, 'reservasi'>;
  reservations: Reservation[];
  onNavigateToReservasi: () => void;
  onSelectReservation: (r: Reservation) => void;
  onCreateForKavling: (kavlingCode: string) => void;
  onLookupQris: (code: string) => Reservation | undefined;
}

export const SecondaryViews: React.FC<SecondaryViewsProps> = ({
  section,
  reservations,
  onNavigateToReservasi,
  onSelectReservation,
  onCreateForKavling,
  onLookupQris,
}) => {
  const [qrInput, setQrInput] = React.useState('');
  const [qrResult, setQrResult] = React.useState<Reservation | null | undefined>(
    undefined
  );

  const totalRevenue = reservations
    .filter((r) => r.status !== 'Dibatalkan')
    .reduce((sum, r) => sum + r.dpAmount, 0);

  const totalReceivable = reservations
    .filter((r) => r.status !== 'Dibatalkan')
    .reduce((sum, r) => sum + getRemainingBalance(r), 0);

  if (section === 'dashboard') {
    const todayCheckIns = reservations.filter(
      (r) => r.checkInDate === WORKSPACE_TODAY && r.status !== 'Dibatalkan'
    );
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-[#DCE7F5] rounded-xl p-5">
            <div className="text-xs font-medium text-[#647DA6]">
              Kas Masuk Terkonfirmasi
            </div>
            <div className="text-2xl font-bold text-[#0F1E3D] font-mono-tabular mt-2">
              {formatRupiah(totalRevenue)}
            </div>
            <div className="text-xs text-[#1D4ED8] mt-1">
              Dari {reservations.length} transaksi aktif
            </div>
          </div>
          <div className="bg-white border border-[#DCE7F5] rounded-xl p-5">
            <div className="text-xs font-medium text-[#647DA6]">
              Menunggu Pelunasan
            </div>
            <div className="text-2xl font-bold text-[#B45309] font-mono-tabular mt-2">
              {formatRupiah(totalReceivable)}
            </div>
            <div className="text-xs text-[#647DA6] mt-1">
              Sisa tagihan DP tamu
            </div>
          </div>
          <div className="bg-white border border-[#DCE7F5] rounded-xl p-5">
            <div className="text-xs font-medium text-[#647DA6]">
              Check-in Hari Ini
            </div>
            <div className="text-2xl font-bold text-[#1D4ED8] font-mono-tabular mt-2">
              {todayCheckIns.length} Grup
            </div>
            <div className="text-xs text-[#647DA6] mt-1">
              Tanggal {formatIndonesianShortDate(WORKSPACE_TODAY)}
            </div>
          </div>
          <div className="bg-white border border-[#DCE7F5] rounded-xl p-5">
            <div className="text-xs font-medium text-[#647DA6]">
              Ketersediaan Kavling
            </div>
            <div className="text-2xl font-bold text-[#0F1E3D] font-mono-tabular mt-2">
              {KAVLING_CATALOG.length - todayCheckIns.length} /{' '}
              {KAVLING_CATALOG.length}
            </div>
            <div className="text-xs text-[#047857] mt-1">
              Unit siap untuk booking baru
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#DCE7F5] rounded-xl p-5">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#EEF4FC]">
            <div>
              <h2 className="text-base font-bold text-[#0F1E3D]">
                Kedatangan Hari Ini (13 Des 2026)
              </h2>
              <p className="text-xs text-[#647DA6]">
                Ringkasan tamu yang dijadwalkan tiba hari ini
              </p>
            </div>
            <button
              type="button"
              onClick={onNavigateToReservasi}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#1D4ED8] text-white hover:bg-[#1E40AF]"
            >
              <span>Kelola di Reservasi</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="divide-y divide-[#EEF4FC]">
            {todayCheckIns.map((r) => (
              <div
                key={r.id}
                className="py-3.5 flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <span className="font-mono-tabular font-bold text-xs text-[#1D4ED8] mr-2">
                    #{r.bookingCode}
                  </span>
                  <span className="text-sm font-semibold text-[#0F1E3D]">
                    {r.guestName}
                  </span>
                  <span className="text-xs text-[#647DA6] ml-2">
                    · {r.kavling} · {r.packageName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectReservation(r)}
                  className="text-xs font-semibold text-[#1D4ED8] hover:underline"
                >
                  Buka Detail
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (section === 'scan_qr') {
    const handleVerify = (e: React.FormEvent) => {
      e.preventDefault();
      const found = onLookupQris(qrInput.trim());
      setQrResult(found || null);
    };

    return (
      <div className="max-w-2xl bg-white border border-[#DCE7F5] rounded-xl p-6 space-y-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
            <QrCode className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#0F1E3D]">
              Verifikasi Tiket &amp; Kode QRIS Tamu
            </h2>
            <p className="text-xs text-[#647DA6] mt-0.5">
              Masukkan 3 digit kode QRIS atau nomor reservasi (contoh: 283, 412,
              739) untuk proses check-in cepat.
            </p>
          </div>
        </div>

        <form onSubmit={handleVerify} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#647DA6] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={qrInput}
              onChange={(e) => setQrInput(e.target.value)}
              placeholder="Contoh: 283 atau 412..."
              className="w-full pl-9 pr-3 py-2.5 text-sm border border-[#DCE7F5] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2.5 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold hover:bg-[#1E40AF]"
          >
            Verifikasi Kode
          </button>
        </form>

        {qrResult === null && (
          <div className="p-4 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#B91C1C]">
            Kode tidak ditemukan. Coba kode #283 (Michael) atau #279 (Nadia).
          </div>
        )}

        {qrResult && (
          <div className="p-4 rounded-xl bg-[#F4F8FE] border border-[#C7DDFC] flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-[#1D4ED8] font-mono-tabular">
                Tiket Valid · #{qrResult.bookingCode} (QRIS {qrResult.qrisCode})
              </div>
              <div className="text-base font-bold text-[#0F1E3D] mt-0.5">
                {qrResult.guestName} — {qrResult.kavling}
              </div>
              <div className="text-xs text-[#4C658C] mt-1">
                {formatIndonesianShortDate(qrResult.checkInDate)} →{' '}
                {formatIndonesianShortDate(qrResult.checkOutDate)} · Sisa:{' '}
                {formatRupiah(getRemainingBalance(qrResult))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onSelectReservation(qrResult)}
              className="px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold hover:bg-[#1E40AF]"
            >
              Proses Tamu
            </button>
          </div>
        )}
      </div>
    );
  }

  if (section === 'kavling') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {KAVLING_CATALOG.map((kav) => {
          const activeBooking = reservations.find(
            (r) =>
              r.kavling === kav.code &&
              r.status !== 'Dibatalkan' &&
              WORKSPACE_TODAY >= r.checkInDate &&
              WORKSPACE_TODAY < r.checkOutDate
          );
          return (
            <div
              key={kav.code}
              className="bg-white border border-[#DCE7F5] rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold text-[#1D4ED8] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>
                        Lahan {kav.lahan} · {kav.spot}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#0F1E3D] mt-1">
                      {kav.code}
                    </h3>
                  </div>
                  <span
                    className={`text-xs font-semibold ${
                      activeBooking ? 'text-[#B45309]' : 'text-[#047857]'
                    }`}
                  >
                    {activeBooking ? 'Terisi Hari Ini' : 'Tersedia'}
                  </span>
                </div>

                <div className="mt-3 text-xs text-[#4C658C] space-y-1">
                  <div>Kapasitas maks: {kav.capacity} orang</div>
                  <div>
                    Tarif dasar:{' '}
                    <span className="font-mono-tabular font-semibold text-[#0F1E3D]">
                      {formatRupiah(kav.basePricePerNight)} / malam
                    </span>
                  </div>
                  <div className="pt-1 text-[#647DA6]">
                    Fasilitas: {kav.facilities.join(' · ')}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#EEF4FC] flex items-center justify-between">
                {activeBooking ? (
                  <button
                    type="button"
                    onClick={() => onSelectReservation(activeBooking)}
                    className="text-xs font-semibold text-[#1D4ED8] hover:underline"
                  >
                    Lihat Tamu: {activeBooking.guestName} (#
                    {activeBooking.bookingCode})
                  </button>
                ) : (
                  <span className="text-xs text-[#647DA6]">Siap ditempati</span>
                )}
                <button
                  type="button"
                  onClick={() => onCreateForKavling(kav.code)}
                  className="px-3 py-1.5 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] text-xs font-semibold hover:bg-[#DBEAFE]"
                >
                  + Booking Unit
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (section === 'paket') {
    return (
      <div className="bg-white border border-[#DCE7F5] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#EEF4FC] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Package className="w-4 h-4 text-[#1D4ED8]" />
            <h2 className="text-sm font-bold text-[#0F1E3D]">
              Katalog Paket Wisata &amp; Camping
            </h2>
          </div>
          <button
            type="button"
            onClick={onNavigateToReservasi}
            className="text-xs font-semibold text-[#1D4ED8] hover:underline"
          >
            Kembali ke Reservasi
          </button>
        </div>
        <div className="divide-y divide-[#EEF4FC]">
          {PACKAGES_LIST.map((pkg) => (
            <div
              key={pkg.name}
              className="px-5 py-4 flex items-center justify-between gap-4"
            >
              <div>
                <div className="text-sm font-semibold text-[#0F1E3D]">
                  {pkg.name}
                </div>
                <div className="text-xs text-[#647DA6]">
                  Termasuk sarapan pagi &amp; akses area wisata Rengganis
                </div>
              </div>
              <div className="font-mono-tabular text-sm font-bold text-[#1D4ED8]">
                {formatRupiah(pkg.defaultPrice)} / malam
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'customer') {
    return (
      <div className="bg-white border border-[#DCE7F5] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#EEF4FC] flex items-center gap-2.5">
          <Users className="w-4 h-4 text-[#1D4ED8]" />
          <h2 className="text-sm font-bold text-[#0F1E3D]">
            Direktori Tamu Reservasi
          </h2>
        </div>
        <div className="divide-y divide-[#EEF4FC]">
          {reservations.map((r) => (
            <div
              key={r.id}
              className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 hover:bg-[#F8FBFF]"
            >
              <div>
                <div className="text-sm font-semibold text-[#0F1E3D]">
                  {r.guestName}
                </div>
                <div className="text-xs text-[#647DA6] font-mono-tabular">
                  {r.guestPhone} {r.guestEmail ? `· ${r.guestEmail}` : ''}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs text-[#4C658C]">
                  Unit terakhir: <strong>{r.kavling}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => onSelectReservation(r)}
                  className="text-xs font-semibold text-[#1D4ED8] hover:underline"
                >
                  Detail Booking #{r.bookingCode}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // kasir or keuangan summary
  return (
    <div className="bg-white border border-[#DCE7F5] rounded-xl p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#EEF4FC]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center">
            {section === 'kasir' ? (
              <CreditCard className="w-5 h-5" />
            ) : (
              <Tent className="w-5 h-5" />
            )}
          </div>
          <div>
            <h2 className="text-base font-bold text-[#0F1E3D]">
              {section === 'kasir'
                ? 'Kasir / POS Pelunasan Cepat'
                : 'Rekapitulasi Pemasukan Reservasi'}
            </h2>
            <p className="text-xs text-[#647DA6]">
              Total masuk {formatRupiah(totalRevenue)} · Piutang aktif{' '}
              {formatRupiah(totalReceivable)}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onNavigateToReservasi}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold hover:bg-[#1E40AF]"
        >
          <CalendarDays className="w-3.5 h-3.5" />
          <span>Buka Daftar Reservasi</span>
        </button>
      </div>

      <div className="divide-y divide-[#EEF4FC]">
        {reservations.map((r) => {
          const remaining = getRemainingBalance(r);
          return (
            <div
              key={r.id}
              className="py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
            >
              <div>
                <span className="font-mono-tabular font-bold text-[#1D4ED8] mr-2">
                  #{r.bookingCode}
                </span>
                <span className="font-semibold text-[#0F1E3D]">
                  {r.guestName}
                </span>
                <span className="text-[#647DA6] ml-2">({r.kavling})</span>
              </div>
              <div className="flex items-center gap-4 font-mono-tabular">
                <span className="text-[#4C658C]">
                  Total: {formatRupiah(getNetTotal(r))}
                </span>
                {remaining === 0 ? (
                  <span className="inline-flex items-center gap-1 text-[#047857] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Lunas
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectReservation(r)}
                    className="px-3 py-1 rounded-md bg-[#EFF6FF] text-[#1D4ED8] font-semibold hover:bg-[#DBEAFE]"
                  >
                    Tagih {formatRupiah(remaining)}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
