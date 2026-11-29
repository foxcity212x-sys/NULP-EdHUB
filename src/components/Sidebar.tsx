import React from 'react';
import {
  Bell,
  Calendar,
  ClipboardList,
  Home,
  Newspaper,
  User,
  X,
} from 'lucide-react';
import { ScreenId, StudentProfile } from '../types/edhub';

interface SidebarProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  student: StudentProfile;
  unreadNotificationsCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: { id: ScreenId; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'home', label: 'Головна', icon: Home },
  { id: 'schedule', label: 'Мій розклад', icon: Calendar },
  { id: 'tasks', label: 'Мої завдання', icon: ClipboardList },
  { id: 'profile', label: 'Профіль', icon: User },
  { id: 'notifications', label: 'Сповіщення', icon: Bell },
  { id: 'news', label: 'Новини', icon: Newspaper },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeScreen,
  onNavigate,
  student,
  unreadNotificationsCount,
  mobileOpen,
  onCloseMobile,
}) => {
  const handleSelect = (screen: ScreenId) => {
    onNavigate(screen);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#FFFFFF] border-r border-[#CBD5E1] w-60 select-none">
      {/* Brand header */}
      <div className="px-5 pt-6 pb-4 flex items-start justify-between">
        <div>
          <button
            type="button"
            onClick={() => handleSelect('home')}
            aria-label="NULP EdHUB — На головну"
            className="text-left focus-visible:outline-2 focus-visible:outline-[#1E40AF] rounded cursor-pointer"
          >
            <span className="block text-[22px] leading-[26px] font-bold tracking-tight text-[#0F172A]">
              NULP
              <br />
              EdHUB
            </span>
          </button>
          <div className="mt-3 h-px w-32 bg-[#CBD5E1]" />
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Закрити меню"
          className="md:hidden p-1.5 rounded-md text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Navigation items */}
      <nav aria-label="Головна навігація" className="flex-1 px-3 py-4 space-y-1.5">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeScreen === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleSelect(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-[13px] leading-[18px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1E40AF] cursor-pointer ${
                isActive
                  ? 'bg-[#DBEAFE] text-[#1D4ED8] border border-[#2563EB]'
                  : 'bg-transparent text-[#0F172A] border border-transparent hover:bg-[#F8FAFC] hover:text-[#1D4ED8]'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon
                  className={`w-5 h-5 shrink-0 ${
                    isActive ? 'text-[#1D4ED8]' : 'text-[#475569]'
                  }`}
                />
                <span className="truncate">{label}</span>
              </span>
              {id === 'notifications' && unreadNotificationsCount > 0 && (
                <span
                  className={`font-mono text-[11px] leading-4 font-semibold px-1.5 py-0.5 rounded ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#1D4ED8]'
                      : 'bg-[#E0E7FF] text-[#4F46E5]'
                  }`}
                >
                  {unreadNotificationsCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Student card at bottom */}
      <div className="px-5 py-4 border-t border-[#CBD5E1]">
        <button
          type="button"
          onClick={() => handleSelect('profile')}
          className="w-full text-left rounded-md p-1.5 -m-1.5 hover:bg-[#F8FAFC] transition-colors focus-visible:outline-2 focus-visible:outline-[#1E40AF] cursor-pointer"
        >
          <p className="font-mono text-[12px] leading-[18px] font-medium text-[#0F172A] truncate">
            {student.firstName} {student.lastName}
          </p>
          <p className="font-mono text-[11px] leading-[18px] text-[#475569] truncate">
            {student.group} · {student.institute}
          </p>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden md:block shrink-0 md:sticky md:top-0 md:h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Меню навігації"
        >
          <div
            className="fixed inset-0 bg-[#0F172A]/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
};
