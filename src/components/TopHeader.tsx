import React from 'react';
import {
  Bell,
  CalendarDays,
  Check,
  Menu,
  Printer,
  QrCode,
  User,
} from 'lucide-react';
import { AppNotification, SidebarSection, StoreBranch } from '../types/reservation';

interface TopHeaderProps {
  activeSection: SidebarSection;
  activeBranch: StoreBranch;
  notifications: AppNotification[];
  onMarkAllRead: () => void;
  onJumpToBooking: (bookingCode: string) => void;
  onOpenScanQr: () => void;
  onPrintSchedule: () => void;
  onOpenMobileMenu: () => void;
}

const SECTION_TITLES: Record<SidebarSection, { group: string; title: string }> = {
  dashboard: { group: 'Umum', title: 'Dashboard Operasional' },
  reservasi: { group: 'Wisata', title: 'Reservasi' },
  scan_qr: { group: 'Wisata', title: 'Scan QR & Check-In' },
  kavling: { group: 'Wisata', title: 'Lahan & Kavling' },
  paket: { group: 'Wisata', title: 'Paket & Voucher' },
  kasir: { group: 'Penjualan', title: 'Kasir / POS' },
  customer: { group: 'Penjualan', title: 'Data Customer' },
  keuangan: { group: 'Keuangan & Analitik', title: 'Laporan Kas' },
};

export const TopHeader: React.FC<TopHeaderProps> = ({
  activeSection,
  activeBranch,
  notifications,
  onMarkAllRead,
  onJumpToBooking,
  onOpenScanQr,
  onPrintSchedule,
  onOpenMobileMenu,
}) => {
  const [notifOpen, setNotifOpen] = React.useState(false);
  const [profileOpen, setProfileOpen] = React.useState(false);
  const unreadCount = notifications.filter((n) => n.unread).length;
  const meta = SECTION_TITLES[activeSection];

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#DCE7F5] px-4 sm:px-6 h-[64px] flex items-center justify-between gap-4 no-print">
      {/* Zone 1: Mobile Menu + Breadcrumb & Page Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Buka menu navigasi"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCE7F5] text-[#1E335A] hover:bg-[#F4F8FE]"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 min-w-0">
          <div className="hidden sm:flex items-center justify-center w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] shrink-0">
            <CalendarDays className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs text-[#647DA6] whitespace-nowrap">
              <span>{activeBranch.name}</span>
              <span aria-hidden="true">/</span>
              <span>{meta.group}</span>
            </div>
            <h1 className="text-base sm:text-lg font-bold text-[#0F1E3D] leading-tight truncate">
              {meta.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Zone 2 & 3: Action Utilities & Profile */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <button
          type="button"
          onClick={onOpenScanQr}
          className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-[#1D4ED8] bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#C7DDFC] transition-colors whitespace-nowrap shrink-0"
        >
          <QrCode className="w-3.5 h-3.5" />
          <span>Scan QR</span>
        </button>

        <button
          type="button"
          onClick={onPrintSchedule}
          title="Cetak Jadwal"
          aria-label="Cetak jadwal reservasi"
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#DCE7F5] text-[#344B73] hover:bg-[#F4F8FE] hover:text-[#1D4ED8] transition-colors"
        >
          <Printer className="w-4 h-4" />
        </button>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setProfileOpen(false);
            }}
            aria-label="Notifikasi"
            className="relative inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#DCE7F5] text-[#344B73] hover:bg-[#F4F8FE] hover:text-[#1D4ED8] transition-colors"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#1D4ED8] text-white text-[10px] font-mono-tabular font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-[#DCE7F5] rounded-xl shadow-lg z-40 overflow-hidden">
              <div className="px-4 py-3 border-b border-[#EBF2FB] flex items-center justify-between">
                <span className="text-sm font-semibold text-[#0F1E3D]">
                  Notifikasi ({unreadCount})
                </span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Tandai dibaca
                  </button>
                )}
              </div>
              <div className="divide-y divide-[#EEF4FC] max-h-72 overflow-y-auto">
                {notifications.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (item.bookingCode) {
                        onJumpToBooking(item.bookingCode);
                      }
                      setNotifOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 hover:bg-[#F5F9FF] transition-colors ${
                      item.unread ? 'bg-[#F8FBFF]' : 'bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#0F1E3D]">
                        {item.title}
                      </span>
                      <span className="text-[11px] text-[#647DA6] whitespace-nowrap">
                        {item.time}
                      </span>
                    </div>
                    <p className="text-xs text-[#4C658C] mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="relative pl-2 border-l border-[#DCE7F5]">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((prev) => !prev);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2.5 py-1 px-1.5 rounded-lg hover:bg-[#F4F8FE] transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-[#1D4ED8] text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
              A
            </div>
            <div className="hidden md:block text-left">
              <div className="text-xs font-semibold text-[#0F1E3D] leading-tight">
                Admin Sistem
              </div>
              <div className="text-[11px] text-[#647DA6] leading-tight">
                superadmin
              </div>
            </div>
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white border border-[#DCE7F5] rounded-xl shadow-lg z-40 py-2">
              <div className="px-4 py-2 border-b border-[#EBF2FB]">
                <p className="text-xs font-semibold text-[#0F1E3D]">Admin Sistem</p>
                <p className="text-[11px] text-[#647DA6]">{activeBranch.name}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onOpenScanQr();
                  setProfileOpen(false);
                }}
                className="w-full px-4 py-2 text-left text-xs text-[#344B73] hover:bg-[#F4F8FE] flex items-center gap-2"
              >
                <QrCode className="w-3.5 h-3.5 text-[#1D4ED8]" />
                <span>Verifikasi QR Tamu</span>
              </button>
              <button
                type="button"
                onClick={() => setProfileOpen(false)}
                className="w-full px-4 py-2 text-left text-xs text-[#344B73] hover:bg-[#F4F8FE] flex items-center gap-2"
              >
                <User className="w-3.5 h-3.5 text-[#1D4ED8]" />
                <span>Profil &amp; Hak Akses</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
