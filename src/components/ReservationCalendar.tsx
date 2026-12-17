import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  formatRupiah,
  getRemainingBalance,
  KAVLING_CATALOG,
  parseLocalISODate,
} from '../data/reservations';
import { Reservation } from '../types/reservation';

interface ReservationCalendarProps {
  reservations: Reservation[];
  onSelectReservation: (r: Reservation) => void;
}

function addDaysISO(iso: string, days: number): string {
  const d = parseLocalISODate(iso);
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

const HARI_SINGKAT = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

export const ReservationCalendar: React.FC<ReservationCalendarProps> = ({
  reservations,
  onSelectReservation,
}) => {
  const [startDate, setStartDate] = React.useState<string>('2026-12-13');

  const days = React.useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const iso = addDaysISO(startDate, i);
      const d = parseLocalISODate(iso);
      return {
        iso,
        dayName: HARI_SINGKAT[d.getDay()],
        dayNumber: d.getDate(),
        monthLabel: d.toLocaleString('id-ID', { month: 'short' }),
      };
    });
  }, [startDate]);

  return (
    <div className="bg-white border border-[#DCE7F5] rounded-xl overflow-hidden">
      {/* Calendar Header Controls */}
      <div className="px-5 py-3.5 border-b border-[#EEF4FC] flex flex-wrap items-center justify-between gap-3 bg-[#F8FBFF]">
        <div>
          <h3 className="text-sm font-bold text-[#0F1E3D]">
            Matriks Okupansi Kavling (7 Hari)
          </h3>
          <p className="text-xs text-[#647DA6]">
            Klik blok reservasi untuk membuka detail tamu &amp; pelunasan
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStartDate((prev) => addDaysISO(prev, -7))}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#DCE7F5] bg-white text-xs font-medium text-[#344B73] hover:text-[#1D4ED8] hover:border-[#93B8F3]"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Minggu Sebelumnya</span>
          </button>
          <button
            type="button"
            onClick={() => setStartDate('2026-12-13')}
            className="px-3 py-1.5 rounded-lg bg-[#EFF6FF] border border-[#C7DDFC] text-xs font-semibold text-[#1D4ED8] hover:bg-[#DBEAFE]"
          >
            13 Des 2026
          </button>
          <button
            type="button"
            onClick={() => setStartDate((prev) => addDaysISO(prev, 7))}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#DCE7F5] bg-white text-xs font-medium text-[#344B73] hover:text-[#1D4ED8] hover:border-[#93B8F3]"
          >
            <span>Minggu Berikutnya</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Occupancy Grid */}
      <div className="overflow-x-auto">
        <div className="min-w-[880px]">
          <div className="grid grid-cols-8 border-b border-[#DCE7F5] bg-[#F4F8FE]">
            <div className="py-3 px-4 text-xs font-semibold text-[#344B73] border-r border-[#DCE7F5]">
              Kavling
            </div>
            {days.map((day) => {
              const isToday = day.iso === '2026-12-13';
              return (
                <div
                  key={day.iso}
                  className={`py-2.5 px-2 text-center border-r last:border-r-0 border-[#DCE7F5] ${
                    isToday ? 'bg-[#E6F0FE]' : ''
                  }`}
                >
                  <div className="text-[11px] text-[#647DA6]">{day.dayName}</div>
                  <div
                    className={`text-sm font-bold tabular-nums ${
                      isToday ? 'text-[#1D4ED8]' : 'text-[#0F1E3D]'
                    }`}
                  >
                    {day.dayNumber} {day.monthLabel}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="divide-y divide-[#EEF4FC]">
            {KAVLING_CATALOG.map((kav) => (
              <div key={kav.code} className="grid grid-cols-8 min-h-[64px]">
                <div className="py-3 px-4 border-r border-[#EEF4FC] flex flex-col justify-center bg-[#FAFCFF]">
                  <span className="text-xs font-bold text-[#0F1E3D]">
                    {kav.code}
                  </span>
                  <span className="text-[11px] text-[#647DA6]">
                    {kav.spot} · Maks {kav.capacity} org
                  </span>
                </div>

                {days.map((day) => {
                  const activeRes = reservations.find(
                    (r) =>
                      r.kavling === kav.code &&
                      r.status !== 'Dibatalkan' &&
                      day.iso >= r.checkInDate &&
                      day.iso < r.checkOutDate
                  );
                  const isCheckOutDay = reservations.find(
                    (r) =>
                      r.kavling === kav.code &&
                      r.status !== 'Dibatalkan' &&
                      day.iso === r.checkOutDate
                  );

                  if (activeRes) {
                    const remaining = getRemainingBalance(activeRes);
                    const isStart = activeRes.checkInDate === day.iso;
                    const bgClass =
                      activeRes.status === 'Pending Reschedule'
                        ? 'bg-[#FEF3C7] border-[#FCD34D] text-[#92400E]'
                        : activeRes.status === 'Check-in'
                        ? 'bg-[#0F3D91] border-[#0A2B6B] text-white'
                        : 'bg-[#1D4ED8] border-[#1E40AF] text-white';

                    return (
                      <div
                        key={day.iso}
                        className="p-1.5 border-r last:border-r-0 border-[#EEF4FC] flex items-stretch"
                      >
                        <button
                          type="button"
                          onClick={() => onSelectReservation(activeRes)}
                          className={`w-full rounded-lg border px-2 py-1.5 text-left transition-opacity hover:opacity-90 flex flex-col justify-between ${bgClass}`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[11px] font-bold truncate">
                              {isStart
                                ? `#${activeRes.bookingCode} ${activeRes.guestName}`
                                : activeRes.guestName}
                            </span>
                          </div>
                          <div className="text-[10px] opacity-90 font-mono-tabular truncate">
                            {remaining > 0
                              ? `Sisa ${formatRupiah(remaining)}`
                              : 'Lunas'}
                          </div>
                        </button>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={day.iso}
                      className="p-1.5 border-r last:border-r-0 border-[#EEF4FC] flex items-center justify-center"
                    >
                      {isCheckOutDay ? (
                        <span className="text-[10px] text-[#647DA6] font-medium">
                          Out #{isCheckOutDay.bookingCode}
                        </span>
                      ) : (
                        <span className="text-[11px] text-[#CBD8EC]">—</span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
