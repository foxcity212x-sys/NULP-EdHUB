export type ScreenId =
  | 'home'
  | 'schedule'
  | 'tasks'
  | 'profile'
  | 'notifications'
  | 'news';

export type LessonType = 'Лекція' | 'Лабораторна' | 'Практична' | 'Іспит';

export type WeekType = 'Чисельник' | 'Знаменник';

export type ScheduleViewMode = 'today' | 'week' | 'dayoff';

export type TaskStatus = 'urgent' | 'upcoming' | 'overdue' | 'submitted';

export type TaskFilterTab = 'all' | 'urgent' | 'submitted';

export type DayOfWeek = 'Понеділок' | 'Вівторок' | 'Середа' | 'Четвер' | "П'ятниця";

export interface StudentProfile {
  lastName: string;
  firstName: string;
  middleName: string;
  institute: string;
  specialty: string;
  group: string;
  email: string;
  studentId: string;
}

export interface NotificationSettings {
  deadlineReminders: boolean;
  scheduleChanges: boolean;
  vnsGrades: boolean;
  universityNews: boolean;
}

export interface ScheduleItem {
  id: string;
  pairNumber: number;
  timeRange: string;
  day: DayOfWeek;
  weekType: WeekType | 'Обидва';
  subject: string;
  lecturer: string;
  room: string;
  type: LessonType;
  vnsUrl: string;
  group: string;
  institute: string;
  specialty: string;
}

export interface TaskItem {
  id: string;
  courseId: string;
  subject: string;
  title: string;
  topic: string;
  deadlineLabel: string;
  status: TaskStatus;
  grade?: string;
  githubUrl?: string;
  submittedAt?: string;
}

export interface CourseItem {
  id: string;
  name: string;
  shortName: string;
  lecturer: string;
  credits: number;
  vnsUrl: string;
}

export interface CourseProgress {
  courseId: string;
  courseName: string;
  completedCount: number;
  totalCount: number;
  percent: number;
  averageGrade: number | null;
}

export interface NewsItem {
  id: string;
  date: string;
  category: 'Навчання' | 'Події' | 'Система' | 'ВНС';
  title: string;
  content: string;
  isUrgentInfo?: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  variant: 'info' | 'warning' | 'success' | 'error';
  read: boolean;
  source: string;
}

export interface TaskFilters {
  search: string;
  tab: TaskFilterTab;
  courseId: string;
}
