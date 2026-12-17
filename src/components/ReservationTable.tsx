import React from 'react';
import {
  ArrowUpDown,
  CheckCircle2,
  CreditCard,
  Eye,
  Ticket,
} from 'lucide-react';
import {
  calculateNights,
  formatIndonesianShortDate,
  formatRupiah,
  getNetTotal,
  getRemainingBalance,
} from '../data/reservations';
import { Reservation } from '../types/reservation';

interface ReservationTableProps {
  reservations: Reservation[];
  onDetail: (r: Reservation) => void;
  onOpenPayment: (r: Reservation) => void;
  onOpenTicket: (r: Reservation, mode: 'ticket' | 'receipt') => void;
}

type SortKey = 'bookingCode' | 'guestName' | 'checkInDate' | 'remaining';

export const ReservationTable: React.FC<ReservationTableProps> = ({
  reservations,
  onDetail,
  onOpenPayment,
  onOpenTicket,
}) => {
  const [sortKey, setSortKey] = React.useState<SortKey>('checkInDate');
  const [sortAsc, setSortAsc] = React.useState<boolean>(true);

  const sorted = React.useMemo(() => {
    const copy = [...reservations];
    copy.sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'bookingCode') {
        cmp = a.bookingCode.localeCompare(b.bookingCode);
      } else if (sortKey === 'guestName') {
        cmp = a.guestName.localeCompare(b.guestName);
      } else if (sortKey === 'checkInDate') {
        cmp = a.checkInDate.localeCompare(b.checkInDate);
      } else if (sortKey === 'remaining') {
        cmp = getRemainingBalance(a) - getRemainingBalance(b);
      }
      return sortAsc ? cmp : -cmp;
    });
    return copy;
  }, [reservations, sortKey, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  return (
    <div className="bg-white border border-[#DCE7F5] rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F4F8FE] border-b border-[#DCE7F5] text-xs font-semibold text-[#344B73]">
              <th className="py-3 px-4 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => toggleSort('bookingCode')}
                  className="inline-flex items-center gap-1 hover:text-[#1D4ED8]"
                >
                  <span>Kode</span>
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="py-3 px-4 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => toggleSort('guestName')}
                  className="inline-flex items-center gap-1 hover:text-[#1D4ED8]"
                >
                  <span>Tamu</span>
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="py-3 px-4 whitespace-nowrap">Kavling &amp; Paket</th>
              <th className="py-3 px-4 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => toggleSort('checkInDate')}
                  className="inline-flex items-center gap-1 hover:text-[#1D4ED8]"
                >
                  <span>Check-in / Out</span>
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="py-3 px-4 text-right whitespace-nowrap">Total</th>
              <th className="py-3 px-4 text-right whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => toggleSort('remaining')}
                  className="inline-flex items-center gap-1 hover:text-[#1D4ED8] ml-auto"
                >
                  <span>Sisa</span>
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="py-3 px-4 whitespace-nowrap">Status</th>
              <th className="py-3 px-4 text-right whitespace-nowrap">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EEF4FC] text-xs">
            {sorted.map((r) => {
              const netTotal = getNetTotal(r);
              const remaining = getRemainingBalance(r);
              const nights = calculateNights(r.checkInDate, r.checkOutDate);
              return (
                <tr
                  key={r.id}
                  className="hover:bg-[#F7FAFF] transition-colors h-[44px]"
                >
                  <td className="py-2.5 px-4 font-mono-tabular font-bold text-[#1D4ED8] whitespace-nowrap">
                    #{r.bookingCode}
                  </td>
                  <td className="py-2.5 px-4">
                    <div className="font-semibold text-[#0F1E3D]">
                      {r.guestName}
                    </div>
                    <div className="text-[11px] text-[#647DA6] font-mono-tabular">
                      {r.guestPhone}
                    </div>
                  </td>
                  <td className="py-2.5 px-4">
                    <div className="font-semibold text-[#1E335A]">
                      {r.kavling}
                    </div>
                    <div className="text-[11px] text-[#647DA6] truncate max-w-[200px]">
                      {r.packageName}
                    </div>
                  </td>
                  <td className="py-2.5 px-4 whitespace-nowrap tabular-nums text-[#1E335A]">
                    <div>
                      {formatIndonesianShortDate(r.checkInDate)} →{' '}
                      {formatIndonesianShortDate(r.checkOutDate)}
                    </div>
                    <div className="text-[11px] text-[#647DA6]">
                      {nights} Malam · {r.guestCount} Tamu
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono-tabular font-semibold text-[#0F1E3D] whitespace-nowrap">
                    {formatRupiah(netTotal)}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono-tabular whitespace-nowrap">
                    {remaining === 0 ? (
                      <span className="inline-flex items-center gap-1 text-[#047857] font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Lunas
                      </span>
                    ) : (
                      <span className="font-semibold text-[#B45309]">
                        {formatRupiah(remaining)}
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-4 whitespace-nowrap">
                    <span
                      className={`font-semibold ${
                        r.status === 'Check-in'
                          ? 'text-[#047857]'
                          : r.status === 'Pending Reschedule'
                          ? 'text-[#B45309]'
                          : r.status === 'Dibatalkan'
                          ? 'text-[#B91C1C]'
                          : 'text-[#1D4ED8]'
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      {remaining > 0 && r.status !== 'Dibatalkan' && (
                        <button
                          type="button"
                          onClick={() => onOpenPayment(r)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#1D4ED8] text-white font-medium hover:bg-[#1E40AF] transition-colors"
                        >
                          <CreditCard className="w-3 h-3" />
                          <span>Bayar</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onOpenTicket(r, 'ticket')}
                        title="Lihat E-Tiket"
                        className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-[#DCE7F5] text-[#344B73] hover:text-[#1D4ED8] hover:bg-[#EFF6FF]"
                      >
                        <Ticket className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDetail(r)}
                        title="Detail Reservasi"
                        className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-[#DCE7F5] text-[#344B73] hover:text-[#1D4ED8] hover:bg-[#EFF6FF]"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
