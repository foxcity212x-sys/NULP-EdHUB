import React from 'react';
import {
  CourseItem,
  NewsItem,
  ScheduleItem,
  ScreenId,
  TaskItem,
  WeekType,
} from '../../types/edhub';
import { getLessonBadgeVariant, getTaskBadgeProps } from '../../utils/badgeHelpers';
import {
  calculateDisciplineProgress,
  countUrgentTasks,
  filterScheduleItems,
} from '../../utils/edhubLogic';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface DashboardScreenProps {
  schedule: ScheduleItem[];
  tasks: TaskItem[];
  courses: CourseItem[];
  news: NewsItem[];
  weekType: WeekType;
  group: string;
  onNavigate: (screen: ScreenId) => void;
  onOpenSubmitModal: (taskId: string) => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  schedule,
  tasks,
  courses,
  news,
  weekType,
  group,
  onNavigate,
  onOpenSubmitModal,
}) => {
  const todayLessons = filterScheduleItems(schedule, {
    weekType,
    group,
  }).filter((item) => item.day === 'Четвер');

  const urgentCount = countUrgentTasks(tasks);
  const progressList = calculateDisciplineProgress(courses, tasks);

  // Order tasks: urgent & overdue first, then upcoming, then submitted
  const orderedTasks = [...tasks]
    .sort((a, b) => {
      const rank: Record<TaskItem['status'], number> = {
        urgent: 0,
        overdue: 1,
        upcoming: 2,
        submitted: 3,
      };
      return rank[a.status] - rank[b.status];
    })
    .slice(0, 4);

  const timeRangeSummary =
    todayLessons.length > 0
      ? `${todayLessons.length} пари · ${todayLessons[0].timeRange.split(' – ')[0]}–${todayLessons[todayLessons.length - 1].timeRange.split(' – ')[1]}`
      : 'Пар немає';

  return (
    <div className="space-y-6">
      {/* Row 1: Nearest classes / Today's schedule table */}
      <section
        aria-labelledby="dashboard-schedule-heading"
        className="rounded-lg border border-[#2563EB] bg-[#FFFFFF] overflow-hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 border-b border-[#CBD5E1]">
          <h2
            id="dashboard-schedule-heading"
            className="text-[15px] leading-6 font-semibold text-[#0F172A]"
          >
            Розклад на день
          </h2>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] leading-[18px] text-[#2563EB] tabular-nums">
              {timeRangeSummary}
            </span>
            <Button
              variant="text"
              size="sm"
              onClick={() => onNavigate('schedule')}
            >
              Весь розклад
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#E0F2FE] border-b border-[#CBD5E1]">
                <th className="px-4 py-2.5 text-[12px] font-medium text-[#0369A1] whitespace-nowrap">
                  Час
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
      </section>

      {/* Row 2: Urgent Deadlines + Latest News */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Urgent Deadlines */}
        <section
          aria-labelledby="dashboard-deadlines-heading"
          className="lg:col-span-6 rounded-lg border border-[#2563EB] bg-[#FFFFFF] flex flex-col"
        >
          <div className="flex items-center justify-between gap-2 px-5 py-4 border-b border-[#CBD5E1]">
            <h2
              id="dashboard-deadlines-heading"
              className="text-[15px] leading-6 font-semibold text-[#0F172A]"
            >
              Найближчі дедлайни
            </h2>
            <span className="font-mono text-[11px] leading-[18px] font-medium text-[#B45309] tabular-nums">
              {urgentCount} {urgentCount === 1 ? 'терміновий' : 'термінових'}
            </span>
          </div>

          <div className="divide-y divide-[#CBD5E1] flex-1">
            {orderedTasks.map((task) => {
              const badge = getTaskBadgeProps(task.status, task.deadlineLabel);
              return (
                <div
                  key={task.id}
                  className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-[13px] leading-[18px] font-medium text-[#0F172A] truncate">
                      {task.subject}: {task.title}
                    </p>
                    {task.status === 'submitted' && task.grade ? (
                      <p className="mt-0.5 text-[11px] leading-[16px] font-medium text-[#047857]">
                        Оцінка: {task.grade}
                      </p>
                    ) : (
                      <p className="mt-0.5 text-[11px] leading-[16px] text-[#475569] truncate">
                        {task.topic}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <Badge variant={badge.variant}>{badge.label}</Badge>
                    {task.status !== 'submitted' && (
                      <Button
                        variant="text"
                        size="sm"
                        onClick={() => onOpenSubmitModal(task.id)}
                      >
                        Здати
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="px-5 py-3 border-t border-[#CBD5E1] bg-[#F8FAFC] flex justify-end rounded-b-lg">
            <Button
              variant="text"
              size="sm"
              onClick={() => onNavigate('tasks')}
            >
              Усі завдання
            </Button>
          </div>
        </section>

        {/* Latest News */}
        <section
          aria-labelledby="dashboard-news-heading"
          className="lg:col-span-6 rounded-lg border border-[#2563EB] bg-[#FFFFFF] flex flex-col"
        >
          <div className="flex items-center justify-between gap-2 px-5 py-4 border-b border-[#CBD5E1]">
            <h2
              id="dashboard-news-heading"
              className="text-[15px] leading-6 font-semibold text-[#0F172A]"
            >
              Останні новини
            </h2>
            <Button
              variant="text"
              size="sm"
              onClick={() => onNavigate('news')}
            >
              Стрічка НУ «ЛП»
            </Button>
          </div>

          <div className="p-5 space-y-4 flex-1">
            {news.slice(0, 3).map((item) => (
              <article
                key={item.id}
                className="pl-3.5 border-l-2 border-[#0369A1]"
              >
                <p className="font-mono text-[11px] leading-[18px] text-[#2563EB]">
                  {item.date} · {item.category}
                </p>
                <h3 className="mt-0.5 text-[13px] leading-[18px] font-medium text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-[12px] leading-[17px] text-[#475569]">
                  {item.content}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* Row 3: Discipline Progress */}
      <section
        aria-labelledby="dashboard-progress-heading"
        className="rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2
            id="dashboard-progress-heading"
            className="text-[15px] leading-6 font-semibold text-[#0F172A]"
          >
            Загальний прогрес по дисциплінах
          </h2>
          <span className="font-mono text-[11px] leading-[18px] text-[#475569]">
            Осінній семестр · {courses.length} дисциплін
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {progressList.map((course) => {
            const isComplete = course.percent === 100;
            return (
              <div
                key={course.courseId}
                className="p-4 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] flex flex-col justify-between gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[13px] leading-[18px] font-medium text-[#0F172A]">
                    {course.courseName}
                  </h3>
                  <span
                    className={`font-mono text-[12px] leading-4 font-semibold tabular-nums shrink-0 ${
                      isComplete ? 'text-[#047857]' : 'text-[#2563EB]'
                    }`}
                  >
                    {course.percent}%
                  </span>
                </div>

                <div
                  className="w-full h-2 rounded-full bg-[#DBEAFE] overflow-hidden"
                  role="progressbar"
                  aria-valuenow={course.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Прогрес з дисципліни ${course.courseName}`}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isComplete ? 'bg-[#047857]' : 'bg-[#2563EB]'
                    }`}
                    style={{ width: `${course.percent}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] leading-4 text-[#475569] font-mono tabular-nums">
                  <span>
                    Здано: {course.completedCount}/{course.totalCount} робіт
                  </span>
                  {course.averageGrade !== null ? (
                    <span className="text-[#047857] font-medium">
                      Сер. бал: {course.averageGrade}
                    </span>
                  ) : (
                    <span>Оцінок ще немає</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
