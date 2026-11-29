import React from 'react';

export type ButtonVariant = 'primary' | 'elevated' | 'secondary' | 'text';
export type ButtonSize = 'sm' | 'md';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#2563EB] text-[#FFFFFF] border border-[#2563EB] hover:bg-[#1D4ED8] hover:border-[#1D4ED8] active:bg-[#1E40AF] active:border-[#1E40AF] disabled:bg-[#CBD5E1] disabled:border-[#CBD5E1] disabled:text-[#475569]',
  elevated:
    'bg-[#FFFFFF] text-[#0F172A] border border-[#CBD5E1] shadow-sm hover:bg-[#F8FAFC] active:bg-[#DBEAFE] disabled:bg-[#CBD5E1] disabled:text-[#475569]',
  secondary:
    'bg-[#FFFFFF] text-[#2563EB] border border-[#2563EB] hover:bg-[#DBEAFE] active:bg-[#DBEAFE] active:text-[#1E40AF] disabled:bg-[#CBD5E1] disabled:border-[#CBD5E1] disabled:text-[#475569]',
  text:
    'bg-transparent text-[#2563EB] border border-transparent hover:text-[#1D4ED8] hover:underline active:text-[#1E40AF] disabled:text-[#475569] disabled:no-underline',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-[12px] leading-4 min-h-[34px]',
  md: 'px-4 py-2 text-[13px] leading-4 min-h-[40px]',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...props
}) => {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] disabled:cursor-not-allowed cursor-pointer ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
