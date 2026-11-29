import React, { useState } from 'react';
import { ExternalLink, FileCheck2, SearchX } from 'lucide-react';
import { CourseItem, TaskFilterTab, TaskItem } from '../../types/edhub';
import { getTaskBadgeProps } from '../../utils/badgeHelpers';
import { filterTasks } from '../../utils/edhubLogic';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { SegmentedControl } from '../ui/SegmentedControl';
import { Select } from '../ui/Select';

interface TasksScreenProps {
  tasks: TaskItem[];
  courses: CourseItem[];
  onOpenSubmitModal: (taskId: string) => void;
}

export const TasksScreen: React.FC<TasksScreenProps> = ({
  tasks,
  courses,
  onOpenSubmitModal,
}) => {
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<TaskFilterTab>('all');
  const [courseId, setCourseId] = useState('all');

  const filtered = filterTasks(tasks, { search, tab, courseId });

  const hasActiveFilters =
    search.trim() !== '' || tab !== 'all' || courseId !== 'all';

  const handleResetFilters = () => {
    setSearch('');
    setTab('all');
    setCourseId('all');
  };

  const courseOptions = [
    { value: 'all', label: 'Усі дисципліни' },
    ...courses.map((c) => ({ value: c.id, label: c.name })),
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left main column: Filters + Lab Tasks list */}
      <div className="lg:col-span-8 space-y-5">
        {/* Filters Card */}
        <section
          aria-label="Фільтри завдань"
          className="rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] p-5 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[15px] leading-6 font-semibold text-[#0F172A]">
              Фільтри
            </h2>
            <SegmentedControl<TaskFilterTab>
              ariaLabel="Фільтр за статусом завдання"
              value={tab}
              onChange={setTab}
              options={[
                { value: 'all', label: 'Усі' },
                { value: 'urgent', label: 'Термінові' },
                { value: 'submitted', label: 'Здані' },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div className="sm:col-span-5">
              <Select
                label="Дисципліна"
                value={courseId}
                options={courseOptions}
                onChange={setCourseId}
              />
            </div>

            <div className="sm:col-span-5">
              <Input
                label="Пошук"
                value={search}
                onChange={setSearch}
                placeholder="Назва або тема лабораторної..."
                clearable
                leftSearchIcon
              />
            </div>

            <div className="sm:col-span-2 flex justify-end">
              <Button
                variant="text"
                size="md"
                onClick={handleResetFilters}
                disabled={!hasActiveFilters}
                className="w-full sm:w-auto"
              >
                Скинути
              </Button>
            </div>
          </div>
        </section>

        {/* Tasks List or Empty State */}
        <section
          aria-label="Список лабораторних робіт"
          className="rounded-lg border border-[#2563EB] bg-[#FFFFFF] overflow-hidden"
        >
          {filtered.length === 0 ? (
            <div className="py-14 px-6 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-full bg-[#F8FAFC] border border-[#CBD5E1] text-[#64748B] flex items-center justify-center mb-3">
                <SearchX className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-[16px] leading-6 font-semibold text-[#0F172A]">
                Нічого не знайдено
              </h3>
              <p className="mt-1 text-[13px] leading-[18px] text-[#475569] max-w-sm">
                За заданими параметрами пошуку або фільтрами завдань не знайдено.
              </p>
              <div className="mt-4">
                <Button variant="text" onClick={handleResetFilters}>
                  Скинути фільтри
                </Button>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-[#CBD5E1]">
              {filtered.map((task) => {
                const badge = getTaskBadgeProps(task.status, task.deadlineLabel);
                const isSubmitted = task.status === 'submitted';

                return (
                  <article
                    key={task.id}
                    className="p-4 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[14px] leading-5 font-semibold text-[#0F172A]">
                          {task.subject}: {task.title}
                        </h3>
                        <Badge variant={badge.variant}>{badge.label}</Badge>
                      </div>
                      <p className="text-[12px] leading-[18px] text-[#475569]">
                        {task.topic}
                      </p>

                      {isSubmitted && (
                        <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] leading-4">
                          {task.grade ? (
                            <span className="font-medium text-[#047857]">
                              Оцінка: {task.grade}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-medium text-[#047857]">
                              <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                              Надіслано на перевірку ({task.submittedAt})
                            </span>
                          )}
                          {task.githubUrl && (
                            <a
                              href={task.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[#2563EB] hover:text-[#1D4ED8] hover:underline max-w-full"
                            >
                              <span className="truncate max-w-[260px]">
                                {task.githubUrl.replace('https://', '')}
                              </span>
                              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {isSubmitted ? (
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => onOpenSubmitModal(task.id)}
                        >
                          Здати роботу
                        </Button>
                      ) : (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => onOpenSubmitModal(task.id)}
                        >
                          Здати роботу
                        </Button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Right sidebar column: My Courses */}
      <aside
        aria-labelledby="my-courses-heading"
        className="lg:col-span-4 rounded-lg border border-[#2563EB] bg-[#FFFFFF] overflow-hidden"
      >
        <div className="px-5 py-4 border-b border-[#CBD5E1]">
          <h2
            id="my-courses-heading"
            className="text-[15px] leading-6 font-semibold text-[#0F172A]"
          >
            Мої курси
          </h2>
        </div>

        <ul className="divide-y divide-[#CBD5E1]">
          {courses.map((course) => (
            <li
              key={course.id}
              className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-[#F8FAFC] transition-colors"
            >
              <div className="min-w-0">
                <p className="text-[13px] leading-[18px] font-medium text-[#0F172A] truncate">
                  {course.name}
                </p>
                <p className="font-mono text-[11px] leading-[16px] text-[#475569]">
                  {course.lecturer} · {course.credits} кред.
                </p>
              </div>
              <a
                href={course.vnsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] leading-[18px] text-[#2563EB] hover:text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
              >
                Перехід до ВНС
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
};
