import React from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-lg border border-[#047857] bg-[#D1FAE5] px-4 py-3 text-[#047857] shadow-md max-w-md"
    >
      <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
      <p className="text-[13px] leading-[18px] font-medium">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Закрити сповіщення"
        className="ml-2 p-1 rounded hover:bg-[#FFFFFF]/50 focus-visible:outline-2 focus-visible:outline-[#047857] cursor-pointer shrink-0"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
};
