import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import {
  DayOfWeek,
  ScheduleItem,
  ScheduleViewMode,
  StudentProfile,
  WeekType,
} from '../../types/edhub';
import { GROUPS_LIST, INSTITUTES, SPECIALTIES_BY_INSTITUTE } from '../../data/mockData';
import { getLessonBadgeVariant } from '../../utils/badgeHelpers';
import { filterScheduleItems } from '../../utils/edhubLogic';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { SegmentedControl } from '../ui/SegmentedControl';
import { Select } from '../ui/Select';

interface ScheduleScreenProps {
  schedule: ScheduleItem[];
  student: StudentProfile;
  weekType: WeekType;
  onWeekTypeChange: (week: WeekType) => void;
}

const DAYS_OF_WEEK: DayOfWeek[] = [
  'Понеділок',
  'Вівторок',
  'Середа',
  'Четвер',
  "П'ятниця",
];

const PAIR_NUMBERS = [1, 2, 3, 4];

export const ScheduleScreen: React.FC<ScheduleScreenProps> = ({
  schedule,
  student,
  weekType,
  onWeekTypeChange,
}) => {
  const [viewMode, setViewMode] = useState<ScheduleViewMode>('today');
  const [institute, setInstitute] = useState(student.institute);
  const [specialty, setSpecialty] = useState(student.specialty);
  const [group, setGroup] = useState(student.group);

  const specialtyOptions = (SPECIALTIES_BY_INSTITUTE[institute] || []).map(
    (s) => ({ value: s, label: s }),
  );

  const handleInstituteChange = (nextInst: string) => {
    setInstitute(nextInst);
    const list = SPECIALTIES_BY_INSTITUTE[nextInst] || [];
    if (list.length > 0) {
      setSpecialty(list[0]);
    }
  };

  const filteredWeekLessons = filterScheduleItems(schedule, {
    weekType,
    institute,
    group,
  });

  const todayLessons = filteredWeekLessons.filter(
    (item) => item.day === 'Четвер',
  );

  return (
    <div className="space-y-6">
      {/* Filters & View Mode Switcher */}
      <section
        aria-label="Фільтри розкладу"
        className="rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-[15px] leading-6 font-semibold text-[#0F172A]">
            Фільтри
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <SegmentedControl<ScheduleViewMode>
              ariaLabel="Режим перегляду розкладу"
              value={viewMode}
              onChange={setViewMode}
              options={[
                { value: 'today', label: 'Сьогодні' },
                { value: 'week', label: 'Тиждень' },
                { value: 'dayoff', label: 'Вихідний' },
              ]}
            />
            <SegmentedControl<WeekType>
              ariaLabel="Тип тижня"
              value={weekType}
              onChange={onWeekTypeChange}
              options={[
                { value: 'Чисельник', label: 'Чисельник' },
                { value: 'Знаменник', label: 'Знаменник' },
              ]}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Select
            label="Інститут"
            value={institute}
            options={INSTITUTES.map((inst) => ({ value: inst, label: inst }))}
            onChange={handleInstituteChange}
          />
          <Select
            label="Спеціальність"
            value={specialty}
            options={specialtyOptions}
            onChange={setSpecialty}
          />
          <Select
            label="Група"
            value={group}
            options={GROUPS_LIST.map((g) => ({ value: g, label: g }))}
            onChange={setGroup}
          />
        </div>
      </section>

      {/* View 1: Day Off Empty State */}
      {viewMode === 'dayoff' && (
        <section
          aria-label="Вихідний день"
          className="rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] py-16 px-6 flex flex-col items-center justify-center text-center"
        >
          <div className="w-14 h-14 rounded-full bg-[#DBEAFE] text-[#1D4ED8] flex items-center justify-center mb-4">
            <Calendar className="w-7 h-7" aria-hidden="true" />
          </div>
          <h3 className="text-[18px] leading-6 font-semibold text-[#0F172A]">
            На сьогодні пар немає
          </h3>
          <p className="mt-1.5 text-[13px] leading-[18px] text-[#475569] max-w-sm">
            Запланованих занять на обраний вихідний день немає. Ви можете переглянути повний розклад на тиждень.
          </p>
          <div className="mt-5">
            <Button
              variant="secondary"
              onClick={() => setViewMode('week')}
            >
              Розклад на тиждень
            </Button>
          </div>
        </section>
      )}

      {/* View 2: Today Schedule Table */}
      {viewMode === 'today' && (
        <section
          aria-labelledby="today-schedule-table-title"
          className="rounded-lg border border-[#2563EB] bg-[#FFFFFF] overflow-hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 border-b border-[#CBD5E1]">
            <h3
              id="today-schedule-table-title"
              className="text-[15px] leading-6 font-semibold text-[#0F172A]"
            >
              Розклад на сьогодні (Четвер)
            </h3>
            <span className="font-mono text-[11px] leading-[18px] text-[#2563EB]">
              {weekType} · Група {group}
            </span>
          </div>

          {todayLessons.length === 0 ? (
            <div className="py-12 px-6 text-center">
              <p className="text-[14px] font-medium text-[#0F172A]">
                Для групи {group} пар на четвер не знайдено
              </p>
              <p className="mt-1 text-[12px] text-[#475569]">
                Оберіть групу ПЗ-22 або перейдіть до розкладу на тиждень.
              </p>
              <div className="mt-4">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setInstitute('ІКНІ');
                    setGroup('ПЗ-22');
                  }}
                >
                  Повернутися до групи ПЗ-22
                </Button>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-[#E0F2FE] border-b border-[#CBD5E1]">
                    <th className="px-4 py-2.5 text-[12px] font-medium text-[#0369A1] whitespace-nowrap">
                      Пара / Час
                    </th>
                    <th className="px-4 py-2.5 text-[12px] font-medium text-[#0369A1]">
                      Дисципліна та викладач
                    </th>
                    <th className="px-4 py-2.5 text-[12px] font-medium text-[#0369A1] whitespace-nowrap">
                      Аудиторія
                    </th>
                    <th className="px-4 py-2.5 text-[12px] font-medium text-[#0369A1] whitespace-nowrap">
                      Тип
                    </th>
                    <th className="px-4 py-2.5 text-[12px] font-medium text-[#0369A1] text-right whitespace-nowrap">
                      ВНС
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#CBD5E1]">
                  {todayLessons.map((lesson) => (
                    <tr
                      key={lesson.id}
                      className="hover:bg-[#F8FAFC] transition-colors"
                    >
                      <td className="px-4 py-3 font-mono text-[12px] leading-[18px] text-[#0F172A] whitespace-nowrap tabular-nums">
                        <span className="font-semibold text-[#2563EB] mr-2">
                          #{lesson.pairNumber}
                        </span>
                        {lesson.timeRange}
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-[13px] leading-[18px] font-medium text-[#0F172A]">
                          {lesson.subject}
                        </p>
                        <p className="font-mono text-[11px] leading-[16px] text-[#475569]">
                          {lesson.lecturer}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-[12px] leading-[18px] text-[#475569] whitespace-nowrap">
                        {lesson.room}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <Badge variant={getLessonBadgeVariant(lesson.type)}>
                          {lesson.type}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <a
                          href={lesson.vnsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[11px] leading-[18px] text-[#2563EB] hover:text-[#1D4ED8] hover:underline"
                        >
                          vns.lpnu.ua
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* View 3: Weekly Schedule Grid */}
      {viewMode === 'week' && (
        <section
          aria-labelledby="week-schedule-grid-title"
          className="rounded-lg border border-[#2563EB] bg-[#FFFFFF] overflow-hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 border-b border-[#CBD5E1]">
            <h3
              id="week-schedule-grid-title"
              className="text-[15px] leading-6 font-semibold text-[#0F172A]"
            >
              Розклад на тиждень
            </h3>
            <span className="font-mono text-[11px] leading-[18px] text-[#2563EB]">
              {weekType} · Група {group}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left table-fixed">
              <thead>
                <tr className="bg-[#E0F2FE] border-b border-[#CBD5E1]">
                  <th className="w-16 px-3 py-2.5 text-center text-[12px] font-medium text-[#0369A1] border-r border-[#CBD5E1]">
                    №
                  </th>
                  {DAYS_OF_WEEK.map((day) => (
                    <th
                      key={day}
                      className="px-3.5 py-2.5 text-[12px] font-medium text-[#0369A1] border-r last:border-r-0 border-[#CBD5E1]"
                    >
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#CBD5E1]">
                {PAIR_NUMBERS.map((pairNum) => (
                  <tr key={pairNum} className="align-top">
                    <td className="px-3 py-4 text-center border-r border-[#CBD5E1] bg-[#F8FAFC]">
                      <span className="text-[18px] font-bold text-[#2563EB] tabular-nums">
                        {pairNum}
                      </span>
                    </td>
                    {DAYS_OF_WEEK.map((day) => {
                      const lesson = filteredWeekLessons.find(
                        (item) =>
                          item.day === day && item.pairNumber === pairNum,
                      );
                      return (
                        <td
                          key={day}
                          className="p-3.5 border-r last:border-r-0 border-[#CBD5E1] min-h-[108px]"
                        >
                          {lesson ? (
                            <div className="space-y-2">
                              <p className="text-[12px] leading-4 font-semibold text-[#0F172A]">
                                {lesson.subject}
                              </p>
                              <p className="font-mono text-[11px] leading-[16px] text-[#475569]">
                                {lesson.lecturer}, {lesson.room}
                              </p>
                              <div className="flex items-center justify-between gap-2 pt-1">
                                <Badge variant={getLessonBadgeVariant(lesson.type)}>
                                  {lesson.type}
                                </Badge>
                                <a
                                  href={lesson.vnsUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-mono text-[10px] text-[#2563EB] hover:text-[#1D4ED8] hover:underline"
                                >
                                  ВНС
                                </a>
                              </div>
                            </div>
                          ) : (
                            <span className="text-[11px] text-[#CBD5E1] select-none">
                              —
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
