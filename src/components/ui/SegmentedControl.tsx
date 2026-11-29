import React from 'react';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className = '',
}: SegmentedControlProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex items-center p-0.5 rounded-md bg-[#DBEAFE] border border-[#2563EB] ${className}`}
    >
      {options.map((opt) => {
        const isActive = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(opt.value)}
            className={`px-3.5 py-1.5 rounded text-[12px] leading-4 font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1E40AF] cursor-pointer ${
              isActive
                ? 'bg-[#2563EB] text-[#FFFFFF] shadow-xs'
                : 'bg-transparent text-[#1D4ED8] hover:bg-[#FFFFFF]/60'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
