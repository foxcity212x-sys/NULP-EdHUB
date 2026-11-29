import {
  CourseItem,
  CourseProgress,
  ScheduleItem,
  TaskFilters,
  TaskItem,
  WeekType,
} from '../types/edhub';

export function validateGithubUrl(rawUrl: string): {
  valid: boolean;
  error?: string;
} {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: false, error: 'Введіть посилання на GitHub-репозиторій' };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      valid: false,
      error: 'Некоректний URL. Приклад: https://github.com/username/repository',
    };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return {
      valid: false,
      error: 'Посилання має починатися з https:// або http://',
    };
  }

  const host = parsed.hostname.toLowerCase();
  const isGithubHost = host === 'github.com' || host.endsWith('.github.com');
  if (!isGithubHost) {
    return {
      valid: false,
      error: 'Вкажіть валідне посилання на github.com (напр., https://github.com/user/repo)',
    };
  }

  const segments = parsed.pathname.split('/').filter(Boolean);
  if (segments.length < 2) {
    return {
      valid: false,
      error: 'URL має містити ім’я користувача та назву репозиторію',
    };
  }

  return { valid: true };
}

export function canSubmitAssignment(params: {
  taskId: string;
  url: string;
  confirmed: boolean;
}): boolean {
  return Boolean(
    params.taskId.trim() && params.url.trim() && params.confirmed,
  );
}

export function filterTasks(
  tasks: TaskItem[],
  filters: TaskFilters,
): TaskItem[] {
  const query = filters.search.trim().toLowerCase();

  return tasks.filter((task) => {
    if (filters.tab === 'urgent') {
      if (task.status !== 'urgent' && task.status !== 'overdue') {
        return false;
      }
    } else if (filters.tab === 'submitted') {
      if (task.status !== 'submitted') {
        return false;
      }
    }

    if (filters.courseId && filters.courseId !== 'all') {
      if (task.courseId !== filters.courseId) {
        return false;
      }
    }

    if (query) {
      const matchesSubject = task.subject.toLowerCase().includes(query);
      const matchesTitle = task.title.toLowerCase().includes(query);
      const matchesTopic = task.topic.toLowerCase().includes(query);
      if (!matchesSubject && !matchesTitle && !matchesTopic) {
        return false;
      }
    }

    return true;
  });
}

export function filterScheduleItems(
  items: ScheduleItem[],
  options: {
    weekType: WeekType;
    institute?: string;
    specialty?: string;
    group?: string;
  },
): ScheduleItem[] {
  return items.filter((item) => {
    const matchesWeek =
      item.weekType === 'Обидва' || item.weekType === options.weekType;
    if (!matchesWeek) return false;

    if (options.institute && item.institute !== options.institute) {
      return false;
    }
    if (options.specialty && item.specialty !== options.specialty) {
      return false;
    }
    if (options.group && item.group !== options.group) {
      return false;
    }
    return true;
  });
}

export function calculateDisciplineProgress(
  courses: CourseItem[],
  tasks: TaskItem[],
): CourseProgress[] {
  return courses.map((course) => {
    const courseTasks = tasks.filter((t) => t.courseId === course.id);
    const completed = courseTasks.filter((t) => t.status === 'submitted');
    const totalCount = courseTasks.length;
    const completedCount = completed.length;
    const percent =
      totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    const numericGrades = completed
      .map((t) => {
        if (!t.grade) return null;
        const match = t.grade.match(/\d+/);
        return match ? Number(match[0]) : null;
      })
      .filter((v): v is number => v !== null);

    const averageGrade =
      numericGrades.length > 0
        ? Math.round(
            numericGrades.reduce((sum, val) => sum + val, 0) /
              numericGrades.length,
          )
        : null;

    return {
      courseId: course.id,
      courseName: course.name,
      completedCount,
      totalCount,
      percent,
      averageGrade,
    };
  });
}

export function countUrgentTasks(tasks: TaskItem[]): number {
  return tasks.filter((t) => t.status === 'urgent' || t.status === 'overdue')
    .length;
}
