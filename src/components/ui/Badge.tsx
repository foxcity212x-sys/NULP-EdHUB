import React from 'react';

export type BadgeVariant =
  | 'lecture'
  | 'lab'
  | 'exam'
  | 'practice'
  | 'warning'
  | 'error'
  | 'success'
  | 'info'
  | 'neutral';

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  lecture: 'bg-[#E0F2FE] text-[#0369A1] border border-transparent',
  info: 'bg-[#E0F2FE] text-[#0369A1] border border-transparent',
  lab: 'bg-[#D1FAE5] text-[#047857] border border-transparent',
  success: 'bg-[#D1FAE5] text-[#047857] border border-transparent',
  exam: 'bg-[#FEE2E2] text-[#B91C1C] border border-transparent',
  error: 'bg-[#FEE2E2] text-[#B91C1C] border border-transparent',
  practice: 'bg-[#E0E7FF] text-[#4F46E5] border border-transparent',
  warning: 'bg-[#FEF3C7] text-[#B45309] border border-transparent',
  neutral: 'bg-[#FFFFFF] text-[#475569] border border-[#CBD5E1] font-mono',
};

export const Badge: React.FC<BadgeProps> = ({
  variant,
  children,
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded text-[11px] leading-[18px] font-medium whitespace-nowrap shrink-0 select-none ${BADGE_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
