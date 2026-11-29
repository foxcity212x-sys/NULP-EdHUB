import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { TaskItem } from '../types/edhub';
import { canSubmitAssignment, validateGithubUrl } from '../utils/edhubLogic';
import { Button } from './ui/Button';
import { Checkbox } from './ui/Checkbox';
import { Input } from './ui/Input';
import { Select } from './ui/Select';

interface SubmitWorkModalProps {
  isOpen: boolean;
  tasks: TaskItem[];
  initialTaskId: string;
  onClose: () => void;
  onSubmit: (payload: { taskId: string; githubUrl: string }) => void;
}

export const SubmitWorkModal: React.FC<SubmitWorkModalProps> = ({
  isOpen,
  tasks,
  initialTaskId,
  onClose,
  onSubmit,
}) => {
  const [selectedTaskId, setSelectedTaskId] = useState(initialTaskId);
  const [githubUrl, setGithubUrl] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [urlError, setUrlError] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (isOpen) {
      const target =
        tasks.find((t) => t.id === initialTaskId) ||
        tasks.find((t) => t.status !== 'submitted') ||
        tasks[0];
      setSelectedTaskId(target?.id || '');
      setGithubUrl(target?.githubUrl || '');
      setConfirmed(false);
      setUrlError(undefined);
    }
  }, [isOpen, initialTaskId, tasks]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const taskOptions = tasks.map((t) => ({
    value: t.id,
    label: `${t.subject}: ${t.title}`,
  }));

  const isSubmitEnabled = canSubmitAssignment({
    taskId: selectedTaskId,
    url: githubUrl,
    confirmed,
  });

  const handleTaskChange = (newId: string) => {
    setSelectedTaskId(newId);
    const chosen = tasks.find((t) => t.id === newId);
    if (chosen?.githubUrl) {
      setGithubUrl(chosen.githubUrl);
    }
  };

  const handleUrlChange = (value: string) => {
    setGithubUrl(value);
    if (urlError) {
      const check = validateGithubUrl(value);
      if (check.valid) {
        setUrlError(undefined);
      }
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSubmitEnabled) return;

    const validation = validateGithubUrl(githubUrl);
    if (!validation.valid) {
      setUrlError(validation.error);
      return;
    }

    onSubmit({
      taskId: selectedTaskId,
      githubUrl: githubUrl.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="submit-work-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0F172A]/45"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal card */}
      <div className="relative z-10 w-full max-w-lg rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] shadow-xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#CBD5E1]">
          <h2
            id="submit-work-title"
            className="text-[18px] leading-6 font-semibold text-[#0F172A]"
          >
            Здати лабораторну роботу
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрити вікно здачі роботи"
            className="p-1.5 rounded-md text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-[#1E40AF] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleFormSubmit} className="p-6 space-y-5" noValidate>
          <Select
            id="submit-lab-select"
            label="Лабораторна робота"
            value={selectedTaskId}
            options={taskOptions}
            placeholder="Оберіть лабораторну роботу"
            onChange={handleTaskChange}
          />

          <Input
            id="submit-github-url"
            label="Посилання на GitHub-репозиторій"
            type="url"
            value={githubUrl}
            onChange={handleUrlChange}
            placeholder="https://github.com/username/repository"
            error={urlError}
            clearable
          />

          <Checkbox
            id="submit-confirm-checkbox"
            checked={confirmed}
            onChange={setConfirmed}
            label="Підтверджую самостійність виконання"
            description="Робота завантажена у репозиторій та готова до перевірки викладачем у ВНС."
          />

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#CBD5E1]">
            <Button variant="text" onClick={onClose}>
              Скасувати
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={!isSubmitEnabled}
            >
              Відправити
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
