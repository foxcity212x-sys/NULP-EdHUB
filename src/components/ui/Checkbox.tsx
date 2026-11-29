import React from 'react';
import { Check } from 'lucide-react';

interface CheckboxProps {
  id?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
  className?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  id,
  checked,
  onChange,
  label,
  description,
  disabled = false,
  className = '',
}) => {
  const generatedId = React.useId();
  const checkboxId = id || generatedId;

  return (
    <label
      htmlFor={checkboxId}
      className={`inline-flex items-start gap-2.5 select-none ${
        disabled ? 'cursor-not-allowed opacity-75' : 'cursor-pointer'
      } ${className}`}
    >
      <span className="relative flex items-center justify-center mt-0.5 w-4 h-4 shrink-0">
        <input
          id={checkboxId}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange(e.target.checked)}
          className={`peer absolute inset-0 w-full h-full opacity-0 m-0 z-10 ${
            disabled ? 'cursor-not-allowed' : 'cursor-pointer'
          }`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none w-4 h-4 rounded flex items-center justify-center border transition-colors duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#1E40AF] ${
            disabled
              ? 'bg-[#CBD5E1] border-[#CBD5E1] text-[#475569]'
              : checked
                ? 'bg-[#2563EB] border-[#2563EB] text-[#FFFFFF]'
                : 'bg-[#FFFFFF] border-[#64748B] peer-hover:border-[#2563EB]'
          }`}
        >
          {checked && <Check className="w-3 h-3 stroke-[3]" />}
        </span>
      </span>
      <span className="flex flex-col">
        <span className="text-[13px] leading-[18px] text-[#0F172A] font-medium">
          {label}
        </span>
        {description && (
          <span className="text-[12px] leading-[16px] text-[#475569] mt-0.5">
            {description}
          </span>
        )}
      </span>
    </label>
  );
};
