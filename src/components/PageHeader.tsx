import React from 'react';
import { ExternalLink, Menu } from 'lucide-react';
import { StudentProfile, WeekType } from '../types/edhub';

interface PageHeaderProps {
  title: string;
  student: StudentProfile;
  weekType: WeekType;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
  onOpenMobileMenu: () => void;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  student,
  weekType,
  actionLabel,
  actionHref,
  onActionClick,
  onOpenMobileMenu,
}) => {
  return (
    <header className="bg-[#FFFFFF] border-b border-[#CBD5E1] px-5 sm:px-8 py-5">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Відкрити меню навігації"
            className="md:hidden mt-1 p-2 rounded-md border border-[#CBD5E1] text-[#0F172A] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-[#1E40AF] cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="min-w-0">
            <h1 className="text-[26px] sm:text-[32px] leading-[34px] font-bold text-[#0F172A] tracking-tight">
              {title}
            </h1>
            <p className="mt-1 font-mono text-[11px] leading-[18px] text-[#2563EB] truncate">
              Четвер, 14.11.2026 · Тиждень: {weekType} · Група {student.group}
            </p>
          </div>
        </div>

        {actionLabel && actionHref && (
          <a
            href={actionHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#2563EB] text-[#FFFFFF] hover:bg-[#1D4ED8] active:bg-[#1E40AF] px-4 py-2 text-[13px] leading-4 font-medium min-h-[40px] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
          >
            <span>{actionLabel}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}

        {actionLabel && !actionHref && onActionClick && (
          <button
            type="button"
            onClick={onActionClick}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#2563EB] text-[#FFFFFF] hover:bg-[#1D4ED8] active:bg-[#1E40AF] px-4 py-2 text-[13px] leading-4 font-medium min-h-[40px] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] cursor-pointer"
          >
            {actionLabel}
          </button>
        )}
      </div>
    </header>
  );
};
