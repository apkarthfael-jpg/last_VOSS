import React from 'react';
import {
  BarChart3,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  LayoutDashboard,
  MapPin,
  Package,
  QrCode,
  Tent,
  Users,
} from 'lucide-react';
import { SidebarSection, StoreBranch } from '../types/reservation';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  activeSection: SidebarSection;
  onSelectSection: (section: SidebarSection) => void;
  branches: StoreBranch[];
  activeBranch: StoreBranch;
  onSelectBranch: (branch: StoreBranch) => void;
  pendingCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavGroup {
  label: string;
  items: {
    id: SidebarSection;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  onToggleCollapse,
  activeSection,
  onSelectSection,
  branches,
  activeBranch,
  onSelectBranch,
  pendingCount,
  mobileOpen,
  onCloseMobile,
}) => {
  const [branchMenuOpen, setBranchMenuOpen] = React.useState(false);

  const navGroups: NavGroup[] = [
    {
      label: 'Umum',
      items: [{ id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard }],
    },
    {
      label: 'Penjualan',
      items: [
        { id: 'kasir', label: 'Kasir / POS', icon: CreditCard },
        { id: 'customer', label: 'Customer', icon: Users },
      ],
    },
    {
      label: 'Wisata',
      items: [
        {
          id: 'reservasi',
          label: 'Reservasi',
          icon: CalendarDays,
          badge: pendingCount > 0 ? pendingCount : undefined,
        },
        { id: 'scan_qr', label: 'Scan QR', icon: QrCode },
        { id: 'kavling', label: 'Lahan & Kavling', icon: Tent },
        { id: 'paket', label: 'Paket & Voucher', icon: Package },
      ],
    },
    {
      label: 'Keuangan & Analitik',
      items: [{ id: 'keuangan', label: 'Laporan Kas', icon: BarChart3 }],
    },
  ];

  const handleNavClick = (section: SidebarSection) => {
    onSelectSection(section);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-[1px] lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-gradient-to-b from-[#091D4A] via-[#0D2A6B] to-[#123788] text-white transition-all duration-200 lg:static lg:translate-x-0 shrink-0 ${
          collapsed ? 'w-[72px]' : 'w-[236px]'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* Seamless VOSS Brand Header on Deep Navy-Cobalt Blue */}
        <div className="relative flex items-center justify-between px-4 py-4 border-b border-white/10 min-h-[76px]">
          <button
            type="button"
            onClick={() => handleNavClick('reservasi')}
            className="flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded-lg"
            title="VOSS — Virtual One-Stop System"
          >
            <img
              src="/assets/aistudio/logo-voss_042fd097.png"
              alt="VOSS Virtual One-Stop System"
              referrerPolicy="no-referrer"
              className={`object-contain shrink-0 transition-all duration-200 ${
                collapsed ? 'h-9 w-9' : 'h-12 w-auto max-w-[152px]'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
            className="hidden lg:inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white/10 text-blue-100 hover:bg-white/20 hover:text-white transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Active Branch Selector */}
        {!collapsed ? (
          <div className="px-3.5 pt-4 pb-3 border-b border-white/10 relative">
            <p className="text-[11px] font-medium text-blue-200/75 mb-1.5 px-0.5">
              Toko Aktif
            </p>
            <button
              type="button"
              onClick={() => setBranchMenuOpen((prev) => !prev)}
              className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white/10 border border-white/15 hover:bg-white/15 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-white truncate">
                  {activeBranch.name}
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-blue-200/80 mt-0.5">
                  <span>superadmin</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeBranch.category}</span>
                </div>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-blue-200 shrink-0 transition-transform duration-150 ${
                  branchMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {branchMenuOpen && (
              <div className="absolute left-3.5 right-3.5 top-full mt-1.5 z-30 bg-white border border-[#DCE7F5] rounded-xl shadow-xl py-1 text-[#0F1E3D]">
                {branches.map((branch) => {
                  const isCurrent = branch.id === activeBranch.id;
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => {
                        onSelectBranch(branch);
                        setBranchMenuOpen(false);
                      }}
                      className={`w-full px-3 py-2 text-left flex items-start gap-2 text-xs transition-colors ${
                        isCurrent
                          ? 'bg-[#EFF6FF] text-[#1D4ED8] font-semibold'
                          : 'text-[#1E335A] hover:bg-[#F6FAFF]'
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#2563EB]" />
                      <div className="min-w-0">
                        <div className="truncate">{branch.name}</div>
                        <div className="text-[11px] font-normal text-[#647DA6] truncate">
                          {branch.location}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="py-3 flex justify-center border-b border-white/10">
            <button
              type="button"
              onClick={onToggleCollapse}
              title={activeBranch.name}
              className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <MapPin className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {navGroups.map((group) => (
            <div key={group.label}>
              {!collapsed && (
                <div className="px-2.5 mb-1.5 text-[11px] font-semibold tracking-wide text-blue-200/60">
                  {group.label}
                </div>
              )}
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        title={collapsed ? item.label : undefined}
                        className={`w-full flex items-center ${
                          collapsed ? 'justify-center px-2' : 'justify-between px-3'
                        } py-2.5 rounded-xl text-[13px] font-medium transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                          isActive
                            ? 'bg-white text-[#0B235A] font-bold shadow-[0_4px_14px_rgba(4,16,48,0.28)]'
                            : 'text-blue-100/85 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              isActive ? 'text-[#1D4ED8]' : 'text-blue-200/80'
                            }`}
                          />
                          {!collapsed && (
                            <span className="truncate">{item.label}</span>
                          )}
                        </span>
                        {!collapsed && item.badge !== undefined && (
                          <span
                            className={`text-[11px] font-mono-tabular font-bold px-1.5 py-0.5 rounded-md ${
                              isActive
                                ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                                : 'bg-white/15 text-white'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Quiet Sidebar Footer */}
        {!collapsed && (
          <div className="px-4 py-3 border-t border-white/10 text-[11px] text-blue-200/70 flex items-center justify-between">
            <span>VOSS Hospitality</span>
            <span className="font-mono-tabular text-blue-100 font-semibold">
              2026
            </span>
          </div>
        )}
      </aside>
    </>
  );
};
