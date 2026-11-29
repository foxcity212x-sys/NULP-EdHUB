import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  id?: string;
  label?: string;
  value: string;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  onChange: (value: string) => void;
  className?: string;
  ariaLabel?: string;
}

export const Select: React.FC<SelectProps> = ({
  id,
  label,
  value,
  options,
  placeholder = 'Оберіть варіант',
  disabled = false,
  onChange,
  className = '',
  ariaLabel,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const generatedId = React.useId();
  const selectId = id || generatedId;

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className={`flex flex-col gap-1.5 relative ${className}`}>
      {label && (
        <label
          htmlFor={selectId}
          className="text-[12px] leading-4 font-medium text-[#0F172A]"
        >
          {label}
        </label>
      )}
      <button
        id={selectId}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel || label || placeholder}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-2 rounded-md border px-3 py-2 text-[13px] leading-[18px] text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1E40AF] ${
          disabled
            ? 'bg-[#CBD5E1] border-[#CBD5E1] text-[#475569] cursor-not-allowed'
            : isOpen
              ? 'bg-[#FFFFFF] border-[#2563EB] ring-1 ring-[#2563EB] text-[#0F172A] cursor-pointer'
              : 'bg-[#FFFFFF] border-[#CBD5E1] hover:border-[#64748B] text-[#0F172A] cursor-pointer'
        }`}
      >
        <span
          className={`truncate ${
            selectedOption ? 'text-[#0F172A]' : 'text-[#64748B]'
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-[#64748B] shrink-0" aria-hidden="true" />
        ) : (
          <ChevronDown className="w-4 h-4 text-[#64748B] shrink-0" aria-hidden="true" />
        )}
      </button>

      {isOpen && !disabled && (
        <div
          role="listbox"
          aria-labelledby={selectId}
          className="absolute left-0 right-0 top-full mt-1 z-40 rounded-md border border-[#CBD5E1] bg-[#FFFFFF] shadow-md max-h-60 overflow-y-auto py-1"
        >
          {options.length === 0 ? (
            <div className="px-3 py-2 text-[12px] text-[#64748B]">
              Не знайдено
            </div>
          ) : (
            options.map((option) => {
              const isSelected = option.value === value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-[13px] leading-[18px] transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#DBEAFE] text-[#1D4ED8] font-medium'
                      : 'text-[#0F172A] hover:bg-[#F8FAFC]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
