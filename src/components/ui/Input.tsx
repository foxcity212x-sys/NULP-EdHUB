import React from 'react';
import { Search, X } from 'lucide-react';

interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  clearable?: boolean;
  onClear?: () => void;
  leftSearchIcon?: boolean;
}

export const Input: React.FC<InputProps> = ({
  id,
  label,
  value,
  onChange,
  error,
  disabled = false,
  clearable = false,
  onClear,
  leftSearchIcon = false,
  className = '',
  ...props
}) => {
  const generatedId = React.useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const hasError = Boolean(error);
  const showClear = clearable && value.length > 0 && !disabled;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-[12px] leading-4 font-medium text-[#0F172A]"
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftSearchIcon && (
          <Search
            className="w-4 h-4 text-[#64748B] absolute left-3 pointer-events-none"
            aria-hidden="true"
          />
        )}
        <input
          id={inputId}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={hasError || undefined}
          aria-describedby={hasError ? errorId : undefined}
          className={`w-full rounded-md border px-3 py-2 text-[13px] leading-[18px] transition-colors duration-150 focus:outline-none ${
            leftSearchIcon ? 'pl-9' : ''
          } ${showClear ? 'pr-8' : ''} ${
            disabled
              ? 'bg-[#CBD5E1] border-[#CBD5E1] text-[#475569] placeholder:text-[#475569] cursor-not-allowed'
              : hasError
                ? 'bg-[#FFFFFF] border-[#B91C1C] text-[#0F172A] placeholder:text-[#64748B] focus:border-[#B91C1C] focus:ring-1 focus:ring-[#B91C1C]'
                : 'bg-[#FFFFFF] border-[#CBD5E1] text-[#0F172A] placeholder:text-[#64748B] hover:border-[#64748B] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]'
          }`}
          {...props}
        />
        {showClear && (
          <button
            type="button"
            onClick={() => {
              onChange('');
              onClear?.();
            }}
            aria-label={label ? `Очистити ${label}` : 'Очистити поле'}
            className="absolute right-2 p-1 rounded text-[#64748B] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-[#1E40AF] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
      {hasError && (
        <p id={errorId} className="text-[11px] leading-4 text-[#B91C1C]">
          {error}
        </p>
      )}
    </div>
  );
};
