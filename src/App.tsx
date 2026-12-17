import React from 'react';
import {
  Calendar,
  CalendarDays,
  CheckCircle2,
  Clock,
  FileDown,
  LayoutList,
  LogIn,
  LogOut,
  Plus,
  Printer,
  RotateCcw,
  Search,
  Table2,
  Wallet,
} from 'lucide-react';
import { ReservationCalendar } from './components/ReservationCalendar';
import { ReservationCard } from './components/ReservationCard';
import {
  CreateReservationModal,
  DetailDrawer,
  PaymentOrDiscountModal,
  RescheduleModal,
  TicketModal,
} from './components/ReservationModals';
import { ReservationTable } from './components/ReservationTable';
import { SecondaryViews } from './components/SecondaryViews';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import {
  calculateNights,
  formatIndonesianFullDate,
  formatRupiah,
  getRemainingBalance,
  INITIAL_NOTIFICATIONS,
  INITIAL_RESERVATIONS,
  KAVLING_CATALOG,
  PACKAGES_LIST,
  STORE_BRANCHES,
  WORKSPACE_TODAY,
} from './data/reservations';
import {
  AppNotification,
  CheckFlowFilter,
  DatePreset,
  PaymentMethod,
  Reservation,
  SidebarSection,
  StatusTab,
  StoreBranch,
  ViewMode,
} from './types/reservation';

export default function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeSection, setActiveSection] =
    React.useState<SidebarSection>('reservasi');
  const [activeBranch, setActiveBranch] = React.useState<StoreBranch>(
    STORE_BRANCHES[0]
  );

  const [reservations, setReservations] =
    React.useState<Reservation[]>(INITIAL_RESERVATIONS);
  const [notifications, setNotifications] = React.useState<AppNotification[]>(
    INITIAL_NOTIFICATIONS
  );

  // Reservation toolbar state
  const [viewMode, setViewMode] = React.useState<ViewMode>('list');
  const [statusTab, setStatusTab] = React.useState<StatusTab>('semua');
  const [pendingPaymentOnly, setPendingPaymentOnly] = React.useState(false);
  const [datePreset, setDatePreset] = React.useState<DatePreset>('minggu_ini');
  const [customStart, setCustomStart] = React.useState('2026-12-13');
  const [customEnd, setCustomEnd] = React.useState('2026-12-20');
  const [checkFlow, setCheckFlow] = React.useState<CheckFlowFilter>('semua');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [qrisQuery, setQrisQuery] = React.useState('');

  // Modal & Drawer state
  const [createModalOpen, setCreateModalOpen] = React.useState(false);
  const [createInitialKavling, setCreateInitialKavling] = React.useState<
    string | undefined
  >(undefined);
  const [detailTarget, setDetailTarget] = React.useState<Reservation | null>(
    null
  );
  const [paymentModalState, setPaymentModalState] = React.useState<{
    reservation: Reservation;
    mode: 'payment' | 'discount';
    autoCheckIn?: boolean;
  } | null>(null);
  const [rescheduleTarget, setRescheduleTarget] =
    React.useState<Reservation | null>(null);
  const [ticketModalState, setTicketModalState] = React.useState<{
    reservation: Reservation;
    mode: 'ticket' | 'receipt';
  } | null>(null);

  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  const showToast = React.useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  React.useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(t);
  }, [toastMessage]);

  // Derived operational metrics
  const pendingPaymentCount = React.useMemo(
    () =>
      reservations.filter(
        (r) => r.status !== 'Dibatalkan' && getRemainingBalance(r) > 0
      ).length,
    [reservations]
  );

  const pendingRescheduleCount = React.useMemo(
    () => reservations.filter((r) => r.status === 'Pending Reschedule').length,
    [reservations]
  );

  const upcomingCheckOutCount = React.useMemo(
    () =>
      reservations.filter(
        (r) =>
          r.status === 'Check-in' && r.checkOutDate >= WORKSPACE_TODAY
      ).length,
    [reservations]
  );

  const todayCheckInCount = React.useMemo(
    () =>
      reservations.filter(
        (r) => r.checkInDate === WORKSPACE_TODAY && r.status !== 'Dibatalkan'
      ).length,
    [reservations]
  );

  const totalCollectedAmount = React.useMemo(
    () =>
      reservations
        .filter((r) => r.status !== 'Dibatalkan')
        .reduce((sum, r) => sum + r.dpAmount, 0),
    [reservations]
  );

  // Filtered reservations
  const filteredReservations = React.useMemo(() => {
    return reservations.filter((r) => {
      if (statusTab === 'pending_reschedule' && r.status !== 'Pending Reschedule') {
        return false;
      }
      if (
        pendingPaymentOnly &&
        (r.status === 'Dibatalkan' || getRemainingBalance(r) === 0)
      ) {
        return false;
      }

      if (datePreset === 'hari_ini') {
        const coversToday =
          r.checkInDate === WORKSPACE_TODAY || r.checkOutDate === WORKSPACE_TODAY;
        if (!coversToday) return false;
      } else if (datePreset === 'minggu_ini') {
        if (r.checkInDate < '2026-12-10' || r.checkInDate > '2026-12-20') {
          return false;
        }
      } else if (datePreset === 'custom') {
        if (r.checkInDate < customStart || r.checkInDate > customEnd) {
          return false;
        }
      }

      if (checkFlow === 'check_in' && r.status !== 'Check-in') return false;
      if (checkFlow === 'check_out' && r.status !== 'Check-out') return false;
      if (
        checkFlow === 'upcoming_checkin' &&
        (r.status !== 'Terkonfirmasi' || r.checkInDate < WORKSPACE_TODAY)
      ) {
        return false;
      }
      if (
        checkFlow === 'upcoming_checkout' &&
        (r.status !== 'Check-in' || r.checkOutDate < WORKSPACE_TODAY)
      ) {
        return false;
      }

      const q = searchQuery.trim().toLowerCase();
      if (q) {
        const hay = [
          r.bookingCode,
          r.guestName,
          r.guestPhone,
          r.kavling,
          r.lahan,
          r.packageName,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [
    reservations,
    statusTab,
    pendingPaymentOnly,
    datePreset,
    customStart,
    customEnd,
    checkFlow,
    searchQuery,
  ]);

  // Group reservations by check-in date for the List view
  const groupedByDate = React.useMemo(() => {
    const groups = new Map<string, Reservation[]>();
    const sorted = [...filteredReservations].sort((a, b) =>
      a.checkInDate.localeCompare(b.checkInDate)
    );
    for (const r of sorted) {
      const list = groups.get(r.checkInDate) || [];
      list.push(r);
      groups.set(r.checkInDate, list);
    }
    return Array.from(groups.entries());
  }, [filteredReservations]);

  // Action Handlers
  const handleCreateReservation = (payload: {
    guestName: string;
    guestPhone: string;
    guestCount: number;
    kavlingCode: string;
    packageName: string;
    checkInDate: string;
    checkOutDate: string;
    dpAmount: number;
    notes: string;
  }) => {
    const kav =
      KAVLING_CATALOG.find((k) => k.code === payload.kavlingCode) ||
      KAVLING_CATALOG[0];
    const pkg =
      PACKAGES_LIST.find((p) => p.name === payload.packageName) ||
      PACKAGES_LIST[0];
    const nights = calculateNights(payload.checkInDate, payload.checkOutDate);
    const totalAmount = pkg.defaultPrice * nights;
    const nextNum =
      Math.max(288, ...reservations.map((r) => Number(r.bookingCode) || 280)) + 1;
    const codeStr = String(nextNum);

    const newRes: Reservation = {
      id: `res-${codeStr}`,
      bookingCode: codeStr,
      qrisCode: codeStr,
      guestName: payload.guestName,
      guestPhone: payload.guestPhone,
      guestCount: payload.guestCount,
      lahan: kav.lahan,
      spot: kav.spot,
      kavling: kav.code,
      packageName: pkg.name,
      checkInDate: payload.checkInDate,
      checkOutDate: payload.checkOutDate,
      totalAmount,
      dpAmount: payload.dpAmount,
      discountAmount: 0,
      status: 'Terkonfirmasi',
      notes: payload.notes || undefined,
      paymentHistory:
        payload.dpAmount > 0
          ? [
              {
                id: `pay-${codeStr}-1`,
                date: '2026-12-13 10:00',
                method: 'QRIS',
                amount: payload.dpAmount,
                note: 'DP Reservasi Baru',
                operator: 'Admin Sistem',
              },
            ]
          : [],
      auditLog: [
        {
          id: `log-${codeStr}-1`,
          timestamp: '2026-12-13 10:00',
          action: 'Reservasi Dibuat',
          detail: `${kav.code} · ${pkg.name}`,
          actor: 'Admin Sistem',
        },
      ],
    };

    setReservations((prev) => [newRes, ...prev]);
    setCreateModalOpen(false);
    setCreateInitialKavling(undefined);
    setActiveSection('reservasi');
    showToast(`Reservasi #${codeStr} (${payload.guestName}) berhasil dibuat.`);
  };

  const handleRecordPayment = (
    reservationId: string,
    amount: number,
    method: PaymentMethod,
    autoCheckIn: boolean
  ) => {
    setReservations((prev) =>
      prev.map((r) => {
        if (r.id !== reservationId) return r;
        const nextDp = r.dpAmount + amount;
        const nextStatus = autoCheckIn ? 'Check-in' : r.status;
        return {
          ...r,
          dpAmount: nextDp,
          status: nextStatus,
          paymentHistory: [
            ...r.paymentHistory,
            {
              id: `pay-${Date.now()}`,
              date: '2026-12-13 15:10',
              method,
              amount,
              note: autoCheckIn ? 'Pelunasan & Check-In' : 'Pembayaran Tambahan',
              operator: 'Admin Sistem',
            },
          ],
          auditLog: [
            ...r.auditLog,
            {
              id: `log-${Date.now()}`,
              timestamp: '2026-12-13 15:10',
              action: autoCheckIn ? 'Lunas & Check-In' : 'Pembayaran Diterima',
              detail: `${formatRupiah(amount)} via ${method}`,
              actor: 'Admin Sistem',
            },
          ],
        };
      })
    );
    setPaymentModalState(null);
    showToast(
      `Pembayaran ${formatRupiah(amount)} (${method}) berhasil dicatat.`
    );
  };

  const handleApplyDiscount = (
    reservationId: string,
    discountAmount: number
  ) => {
    setReservations((prev) =>
      prev.map((r) => {
        if (r.id !== reservationId) return r;
        return {
          ...r,
          discountAmount,
          auditLog: [
            ...r.auditLog,
            {
              id: `log-${Date.now()}`,
              timestamp: '2026-12-13 15:15',
              action: 'Diskon Diperbarui',
              detail: `Potongan sebesar ${formatRupiah(discountAmount)}`,
              actor: 'Admin Sistem',
            },
          ],
        };
      })
    );
    setPaymentModalState(null);
    showToast(`Diskon ${formatRupiah(discountAmount)} berhasil diterapkan.`);
  };

  const handleReschedule = (
    reservationId: string,
    checkInDate: string,
    checkOutDate: string,
    kavlingCode: string
  ) => {
    const kav =
      KAVLING_CATALOG.find((k) => k.code === kavlingCode) || KAVLING_CATALOG[0];
    setReservations((prev) =>
      prev.map((r) => {
        if (r.id !== reservationId) return r;
        return {
          ...r,
          checkInDate,
          checkOutDate,
          kavling: kav.code,
          lahan: kav.lahan,
          spot: kav.spot,
          status: 'Terkonfirmasi',
          rescheduleReason: undefined,
          auditLog: [
            ...r.auditLog,
            {
              id: `log-${Date.now()}`,
              timestamp: '2026-12-13 15:20',
              action: 'Reschedule Disetujui',
              detail: `Dipindah ke ${kav.code} (${checkInDate} → ${checkOutDate})`,
              actor: 'Admin Sistem',
            },
          ],
        };
      })
    );
    setRescheduleTarget(null);
    showToast('Jadwal reservasi berhasil diperbarui & dikonfirmasi.');
  };

  const handleToggleCheckStatus = (r: Reservation) => {
    const nextStatus =
      r.status === 'Terkonfirmasi' ? 'Check-in' : 'Check-out';
    setReservations((prev) =>
      prev.map((item) =>
        item.id === r.id
          ? {
              ...item,
              status: nextStatus,
              auditLog: [
                ...item.auditLog,
                {
                  id: `log-${Date.now()}`,
                  timestamp: '2026-12-13 15:25',
                  action: `Status Diubah: ${nextStatus}`,
                  detail: `Tamu ${r.guestName} (${r.kavling})`,
                  actor: 'Admin Sistem',
                },
              ],
            }
          : item
      )
    );
    showToast(`Reservasi #${r.bookingCode} diubah menjadi ${nextStatus}.`);
  };

  const handleCancelReservation = (r: Reservation) => {
    setReservations((prev) =>
      prev.map((item) =>
        item.id === r.id
          ? {
              ...item,
              status: 'Dibatalkan',
              auditLog: [
                ...item.auditLog,
                {
                  id: `log-${Date.now()}`,
                  timestamp: '2026-12-13 15:30',
                  action: 'Reservasi Dibatalkan',
                  detail: `Dibatalkan oleh operator`,
                  actor: 'Admin Sistem',
                },
              ],
            }
          : item
      )
    );
    showToast(`Reservasi #${r.bookingCode} telah dibatalkan.`);
  };

  const handleDeleteReservation = (r: Reservation) => {
    setReservations((prev) => prev.filter((item) => item.id !== r.id));
    showToast(`Data reservasi #${r.bookingCode} dihapus dari daftar.`);
  };

  const handleLookupQris = (e: React.FormEvent) => {
    e.preventDefault();
    const code = qrisQuery.trim();
    if (!code) return;
    const found = reservations.find(
      (r) => r.qrisCode === code || r.bookingCode === code
    );
    if (found) {
      setDetailTarget(found);
      showToast(`Kode QRIS ${code} cocok dengan #${found.bookingCode} (${found.guestName}).`);
    } else {
      showToast(`Kode QRIS "${code}" tidak ditemukan.`);
    }
  };

  const handleResetFilters = () => {
    setStatusTab('semua');
    setPendingPaymentOnly(false);
    setDatePreset('bulan_ini');
    setCheckFlow('semua');
    setSearchQuery('');
    setQrisQuery('');
  };

  return (
    <div className="min-h-screen flex bg-[#F4F8FD] text-[#0F1E3D]">
      {/* Left Navigation Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        branches={STORE_BRANCHES}
        activeBranch={activeBranch}
        onSelectBranch={(b) => {
          setActiveBranch(b);
          showToast(`Beralih ke cabang ${b.name}`);
        }}
        pendingCount={pendingPaymentCount}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Right Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <TopHeader
          activeSection={activeSection}
          activeBranch={activeBranch}
          notifications={notifications}
          onMarkAllRead={() =>
            setNotifications((prev) =>
              prev.map((n) => ({ ...n, unread: false }))
            )
          }
          onJumpToBooking={(code) => {
            setActiveSection('reservasi');
            const target = reservations.find((r) => r.bookingCode === code);
            if (target) setDetailTarget(target);
          }}
          onOpenScanQr={() => setActiveSection('scan_qr')}
          onPrintSchedule={() => window.print()}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 max-w-[1600px] w-full mx-auto space-y-5">
          {activeSection !== 'reservasi' ? (
            <SecondaryViews
              section={activeSection}
              reservations={reservations}
              onNavigateToReservasi={() => setActiveSection('reservasi')}
              onSelectReservation={(r) => setDetailTarget(r)}
              onCreateForKavling={(kavCode) => {
                setCreateInitialKavling(kavCode);
                setCreateModalOpen(true);
              }}
              onLookupQris={(code) =>
                reservations.find(
                  (r) => r.qrisCode === code || r.bookingCode === code
                )
              }
            />
          ) : (
            <>
              {/* BankCo / Xeloro-Inspired Blue & White Operational KPI Strip */}
              <section
                aria-label="Ringkasan reservasi"
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5"
              >
                {/* Featured Royal Blue Gradient Card */}
                <div className="rounded-2xl p-4 bg-gradient-to-br from-[#0B2A6F] via-[#1342A3] to-[#1D4ED8] text-white shadow-[0_8px_24px_rgba(29,78,216,0.22)] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-blue-100 font-medium">
                      <Wallet className="w-4 h-4 text-cyan-300 shrink-0" />
                      <span>Kas Reservasi Masuk</span>
                    </div>
                    <div className="text-lg sm:text-xl font-bold font-mono-tabular mt-1.5 truncate">
                      {formatRupiah(totalCollectedAmount)}
                    </div>
                    <div className="text-[11px] text-blue-100/90 mt-1 font-mono-tabular">
                      {reservations.length} Reservasi Aktif
                    </div>
                  </div>
                  <svg
                    width="64"
                    height="36"
                    viewBox="0 0 64 36"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0 opacity-90"
                  >
                    <path
                      d="M2 28C10 26 14 16 22 18C30 20 34 10 42 12C50 14 54 6 62 4"
                      stroke="#67E8F9"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M2 28C10 26 14 16 22 18C30 20 34 10 42 12C50 14 54 6 62 4V34H2V28Z"
                      fill="url(#kpiBlueGrad)"
                    />
                    <defs>
                      <linearGradient id="kpiBlueGrad" x1="32" y1="4" x2="32" y2="34" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#67E8F9" stopOpacity="0.35" />
                        <stop offset="1" stopColor="#67E8F9" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                {/* KPI 2: Check-in Hari Ini */}
                <div className="bg-white border border-[#E0E9F6] rounded-2xl p-4 shadow-[0_2px_10px_rgba(12,34,88,0.04)] flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#647DA6] font-medium">
                      <span className="w-7 h-7 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
                        <LogIn className="w-3.5 h-3.5" />
                      </span>
                      <span>Check-in Hari Ini</span>
                    </div>
                    <div className="text-xl font-bold text-[#0B1F4B] font-mono-tabular mt-1.5">
                      {todayCheckInCount} <span className="text-xs font-normal text-[#647DA6]">Grup</span>
                    </div>
                    <div className="text-[11px] text-[#1D4ED8] font-medium mt-0.5">
                      Jadwal 13 Des 2026
                    </div>
                  </div>
                  <svg width="52" height="32" viewBox="0 0 52 32" aria-hidden="true" className="shrink-0">
                    <rect x="2" y="18" width="7" height="12" rx="2" fill="#DBEAFE" />
                    <rect x="12" y="12" width="7" height="18" rx="2" fill="#BFDBFE" />
                    <rect x="22" y="15" width="7" height="15" rx="2" fill="#93C5FD" />
                    <rect x="32" y="8" width="7" height="22" rx="2" fill="#3B82F6" />
                    <rect x="42" y="4" width="7" height="26" rx="2" fill="#1D4ED8" />
                  </svg>
                </div>

                {/* KPI 3: Upcoming Check-out */}
                <div className="bg-white border border-[#E0E9F6] rounded-2xl p-4 shadow-[0_2px_10px_rgba(12,34,88,0.04)] flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#647DA6] font-medium">
                      <span className="w-7 h-7 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
                        <LogOut className="w-3.5 h-3.5" />
                      </span>
                      <span>Upcoming Check-out</span>
                    </div>
                    <div className="text-xl font-bold text-[#0B1F4B] font-mono-tabular mt-1.5">
                      {upcomingCheckOutCount} <span className="text-xs font-normal text-[#647DA6]">Unit</span>
                    </div>
                    <div className="text-[11px] text-[#047857] font-medium mt-0.5">
                      Sedang menginap aktif
                    </div>
                  </div>
                  <svg width="56" height="32" viewBox="0 0 56 32" fill="none" aria-hidden="true" className="shrink-0">
                    <path
                      d="M3 22L14 19L23 24L35 12L44 15L53 6"
                      stroke="#1D4ED8"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="53" cy="6" r="3" fill="#1D4ED8" />
                  </svg>
                </div>

                {/* KPI 4: Interactive Pending Payment Filter */}
                <button
                  type="button"
                  onClick={() => setPendingPaymentOnly((prev) => !prev)}
                  className={`text-left rounded-2xl p-4 border transition-all flex items-center justify-between gap-3 ${
                    pendingPaymentOnly
                      ? 'bg-[#0F2C73] border-[#0F2C73] text-white shadow-[0_6px_18px_rgba(15,44,115,0.22)]'
                      : 'bg-white border-[#E0E9F6] shadow-[0_2px_10px_rgba(12,34,88,0.04)] hover:border-[#93B8F3]'
                  }`}
                >
                  <div>
                    <div
                      className={`flex items-center gap-2 text-xs font-medium ${
                        pendingPaymentOnly ? 'text-blue-100' : 'text-[#647DA6]'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                          pendingPaymentOnly
                            ? 'bg-white/15 text-white'
                            : 'bg-[#FFFBEB] text-[#D97706]'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5" />
                      </span>
                      <span>Pending Payment</span>
                    </div>
                    <div
                      className={`text-xl font-bold font-mono-tabular mt-1.5 ${
                        pendingPaymentOnly ? 'text-white' : 'text-[#B45309]'
                      }`}
                    >
                      {pendingPaymentCount}{' '}
                      <span
                        className={`text-xs font-normal ${
                          pendingPaymentOnly ? 'text-blue-200' : 'text-[#647DA6]'
                        }`}
                      >
                        Tagihan
                      </span>
                    </div>
                    <div
                      className={`text-[11px] font-medium mt-0.5 ${
                        pendingPaymentOnly ? 'text-cyan-300' : 'text-[#1D4ED8]'
                      }`}
                    >
                      {pendingPaymentOnly ? 'Filter aktif · Klik reset' : 'Klik untuk memfilter'}
                    </div>
                  </div>
                  <svg width="42" height="42" viewBox="0 0 42 42" aria-hidden="true" className="shrink-0">
                    <circle
                      cx="21"
                      cy="21"
                      r="16"
                      fill="none"
                      stroke={pendingPaymentOnly ? 'rgba(255,255,255,0.2)' : '#FEF3C7'}
                      strokeWidth="4"
                    />
                    <circle
                      cx="21"
                      cy="21"
                      r="16"
                      fill="none"
                      stroke={pendingPaymentOnly ? '#67E8F9' : '#D97706'}
                      strokeWidth="4"
                      strokeDasharray="100"
                      strokeDashoffset="35"
                      strokeLinecap="round"
                      transform="rotate(-90 21 21)"
                    />
                  </svg>
                </button>
              </section>

              {/* Unified Blue-and-White Control Toolbar */}
              <section className="bg-white border border-[#E0E9F6] rounded-2xl p-4 shadow-[0_2px_10px_rgba(12,34,88,0.04)] space-y-3.5 no-print">
                {/* Row 1: View Mode Switcher | Status Tabs | Primary Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {/* View Switcher */}
                  <div className="inline-flex items-center p-1 rounded-lg bg-[#F4F8FE] border border-[#DCE7F5]">
                    <button
                      type="button"
                      onClick={() => setViewMode('kalender')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        viewMode === 'kalender'
                          ? 'bg-[#1D4ED8] text-white'
                          : 'text-[#4C658C] hover:text-[#0F1E3D]'
                      }`}
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Kalender</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        viewMode === 'list'
                          ? 'bg-[#1D4ED8] text-white'
                          : 'text-[#4C658C] hover:text-[#0F1E3D]'
                      }`}
                    >
                      <LayoutList className="w-3.5 h-3.5" />
                      <span>List</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('table')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        viewMode === 'table'
                          ? 'bg-[#1D4ED8] text-white'
                          : 'text-[#4C658C] hover:text-[#0F1E3D]'
                      }`}
                    >
                      <Table2 className="w-3.5 h-3.5" />
                      <span>Table</span>
                    </button>
                  </div>

                  {/* Status Segmented Tabs */}
                  <div className="inline-flex items-center p-1 rounded-lg bg-[#F4F8FE] border border-[#DCE7F5]">
                    <button
                      type="button"
                      onClick={() => setStatusTab('semua')}
                      className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        statusTab === 'semua'
                          ? 'bg-white text-[#1D4ED8] shadow-xs border border-[#DCE7F5]'
                          : 'text-[#4C658C] hover:text-[#0F1E3D]'
                      }`}
                    >
                      Semua
                    </button>
                    <button
                      type="button"
                      onClick={() => setStatusTab('pending_reschedule')}
                      className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        statusTab === 'pending_reschedule'
                          ? 'bg-white text-[#1D4ED8] shadow-xs border border-[#DCE7F5]'
                          : 'text-[#4C658C] hover:text-[#0F1E3D]'
                      }`}
                    >
                      Pending Reschedule ({pendingRescheduleCount})
                    </button>
                  </div>

                  {/* Print, Export PDF, and Create CTA */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#344B73] bg-white border border-[#DCE7F5] hover:border-[#93B8F3] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Cetak Jadwal</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        window.print();
                        showToast('Menyiapkan ekspor jadwal PDF...');
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#344B73] bg-white border border-[#DCE7F5] hover:border-[#93B8F3] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                    >
                      <FileDown className="w-3.5 h-3.5" />
                      <span>Cetak Jadwal (PDF)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCreateInitialKavling(undefined);
                        setCreateModalOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Buat Reservasi</span>
                    </button>
                  </div>
                </div>

                {/* Row 2: Date Presets & Search + QRIS Lookup */}
                <div className="pt-3 border-t border-[#EEF4FC] flex flex-col xl:flex-row xl:items-center justify-between gap-3">
                  {/* Date Presets + Check-in Flow */}
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex items-center rounded-lg border border-[#DCE7F5] overflow-hidden bg-white">
                      {(
                        [
                          { id: 'hari_ini', label: 'Hari Ini' },
                          { id: 'minggu_ini', label: 'Minggu Ini' },
                          { id: 'bulan_ini', label: 'Bulan Ini' },
                          { id: 'custom', label: 'Custom' },
                        ] as { id: DatePreset; label: string }[]
                      ).map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setDatePreset(preset.id)}
                          className={`px-3 py-1.5 text-xs font-semibold border-r last:border-r-0 border-[#DCE7F5] transition-colors whitespace-nowrap shrink-0 ${
                            datePreset === preset.id
                              ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                              : 'text-[#4C658C] hover:bg-[#F8FBFF]'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>

                    {datePreset === 'custom' && (
                      <div className="flex items-center gap-1.5 text-xs">
                        <input
                          type="date"
                          value={customStart}
                          onChange={(e) => setCustomStart(e.target.value)}
                          className="px-2 py-1 border border-[#DCE7F5] rounded-md text-xs"
                        />
                        <span className="text-[#647DA6]">s/d</span>
                        <input
                          type="date"
                          value={customEnd}
                          onChange={(e) => setCustomEnd(e.target.value)}
                          className="px-2 py-1 border border-[#DCE7F5] rounded-md text-xs"
                        />
                      </div>
                    )}

                    <div className="inline-flex items-center p-1 rounded-lg bg-[#F4F8FE] border border-[#DCE7F5]">
                      {(
                        [
                          { id: 'semua', label: 'Semua' },
                          { id: 'check_in', label: 'Check-in' },
                          { id: 'check_out', label: 'Check-out' },
                          { id: 'upcoming_checkin', label: 'Upcoming Checkin' },
                          {
                            id: 'upcoming_checkout',
                            label: `Upcoming Checkout (${upcomingCheckOutCount})`,
                          },
                        ] as { id: CheckFlowFilter; label: string }[]
                      ).map((flow) => (
                        <button
                          key={flow.id}
                          type="button"
                          onClick={() => setCheckFlow(flow.id)}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                            checkFlow === flow.id
                              ? 'bg-[#1D4ED8] text-white font-semibold'
                              : 'text-[#4C658C] hover:text-[#0F1E3D]'
                          }`}
                        >
                          {flow.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Search & QRIS Code Lookup */}
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative flex-1 min-w-[220px]">
                      <Search className="w-3.5 h-3.5 text-[#647DA6] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari nama, HP, kavling, ID..."
                        className="w-full pl-8 pr-3 py-1.5 text-xs border border-[#DCE7F5] rounded-lg bg-[#FAFCFF] focus:bg-white focus:outline-none focus:border-[#1D4ED8]"
                      />
                    </div>

                    <form
                      onSubmit={handleLookupQris}
                      className="flex items-center gap-1.5"
                    >
                      <input
                        type="text"
                        maxLength={4}
                        value={qrisQuery}
                        onChange={(e) => setQrisQuery(e.target.value)}
                        placeholder="Kode QRIS (100-999)"
                        className="w-36 px-2.5 py-1.5 text-xs font-mono-tabular border border-[#DCE7F5] rounded-lg bg-[#FAFCFF] focus:bg-white focus:outline-none focus:border-[#1D4ED8]"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#EFF6FF] text-[#1D4ED8] border border-[#C7DDFC] hover:bg-[#DBEAFE] transition-colors whitespace-nowrap shrink-0"
                      >
                        Cari QRIS
                      </button>
                    </form>
                  </div>
                </div>
              </section>

              {/* Main Data Viewport */}
              {filteredReservations.length === 0 ? (
                <div className="bg-white border border-[#DCE7F5] rounded-xl p-12 text-center space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center mx-auto">
                    <CalendarDays className="w-5 h-5" />
                  </div>
                  <h2 className="text-base font-bold text-[#0F1E3D]">
                    Tidak ada reservasi yang sesuai filter
                  </h2>
                  <p className="text-xs text-[#647DA6] max-w-md mx-auto">
                    Ubah kata kunci pencarian, rentang tanggal, atau reset filter
                    untuk menampilkan seluruh jadwal reservasi.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#1D4ED8] text-white hover:bg-[#1E40AF]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Semua Filter</span>
                  </button>
                </div>
              ) : viewMode === 'table' ? (
                <ReservationTable
                  reservations={filteredReservations}
                  onDetail={(r) => setDetailTarget(r)}
                  onOpenPayment={(r) =>
                    setPaymentModalState({ reservation: r, mode: 'payment' })
                  }
                  onOpenTicket={(r, mode) =>
                    setTicketModalState({ reservation: r, mode })
                  }
                />
              ) : viewMode === 'kalender' ? (
                <ReservationCalendar
                  reservations={reservations}
                  onSelectReservation={(r) => setDetailTarget(r)}
                />
              ) : (
                /* List View Grouped by Check-in Date (4 Cards Across on Desktop) */
                <div className="space-y-6">
                  {groupedByDate.map(([dateIso, items]) => (
                    <section key={dateIso} className="space-y-3">
                      <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white border border-[#DCE7F5] shadow-[0_1px_4px_rgba(12,34,88,0.03)]">
                        <div className="flex items-center gap-2.5">
                          <span className="w-7 h-7 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center">
                            <CalendarDays className="w-4 h-4" />
                          </span>
                          <h2 className="text-xs sm:text-sm font-bold text-[#0B1F4B]">
                            {formatIndonesianFullDate(dateIso)}
                          </h2>
                        </div>
                        <span className="text-xs font-mono-tabular font-semibold text-[#1D4ED8]">
                          {items.length} Reservasi
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                        {items.map((r) => (
                          <ReservationCard
                            key={r.id}
                            reservation={r}
                            onDetail={(target) => setDetailTarget(target)}
                            onOpenPayment={(target, autoCheckIn) =>
                              setPaymentModalState({
                                reservation: target,
                                mode: 'payment',
                                autoCheckIn,
                              })
                            }
                            onOpenDiscount={(target) =>
                              setPaymentModalState({
                                reservation: target,
                                mode: 'discount',
                              })
                            }
                            onOpenReschedule={(target) =>
                              setRescheduleTarget(target)
                            }
                            onToggleCheckStatus={handleToggleCheckStatus}
                            onOpenTicket={(target, mode) =>
                              setTicketModalState({ reservation: target, mode })
                            }
                            onSendWhatsApp={(target) =>
                              showToast(
                                `E-Tiket #${target.bookingCode} dikirim ke WhatsApp ${target.guestPhone}.`
                              )
                            }
                            onCancel={handleCancelReservation}
                            onDelete={handleDeleteReservation}
                          />
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Modals & Drawers */}
      {createModalOpen && (
        <CreateReservationModal
          initialKavling={createInitialKavling}
          onClose={() => {
            setCreateModalOpen(false);
            setCreateInitialKavling(undefined);
          }}
          onCreate={handleCreateReservation}
        />
      )}

      {paymentModalState && (
        <PaymentOrDiscountModal
          reservation={paymentModalState.reservation}
          mode={paymentModalState.mode}
          autoCheckInDefault={paymentModalState.autoCheckIn}
          onClose={() => setPaymentModalState(null)}
          onSubmitPayment={handleRecordPayment}
          onSubmitDiscount={handleApplyDiscount}
        />
      )}

      {rescheduleTarget && (
        <RescheduleModal
          reservation={rescheduleTarget}
          onClose={() => setRescheduleTarget(null)}
          onSubmit={handleReschedule}
        />
      )}

      {detailTarget && (
        <DetailDrawer
          reservation={
            reservations.find((r) => r.id === detailTarget.id) || detailTarget
          }
          onClose={() => setDetailTarget(null)}
          onOpenPayment={(r) => {
            setDetailTarget(null);
            setPaymentModalState({ reservation: r, mode: 'payment' });
          }}
          onOpenTicket={(r, mode) => {
            setDetailTarget(null);
            setTicketModalState({ reservation: r, mode });
          }}
        />
      )}

      {ticketModalState && (
        <TicketModal
          reservation={ticketModalState.reservation}
          mode={ticketModalState.mode}
          branchName={activeBranch.name}
          onClose={() => setTicketModalState(null)}
          onSendWhatsApp={(r) => {
            showToast(
              `Tiket #${r.bookingCode} berhasil dikirim ke WhatsApp ${r.guestPhone}.`
            );
            setTicketModalState(null);
          }}
        />
      )}

      {/* Clean Blue Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#0F244D] text-white text-xs font-medium shadow-lg border border-[#1D4ED8]/40 no-print"
        >
          <CheckCircle2 className="w-4 h-4 text-[#60A5FA] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
