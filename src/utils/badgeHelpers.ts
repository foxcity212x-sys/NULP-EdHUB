import { LessonType, TaskStatus } from '../types/edhub';
import { BadgeVariant } from '../components/ui/Badge';

export function getLessonBadgeVariant(type: LessonType): BadgeVariant {
  switch (type) {
    case 'Лекція':
      return 'lecture';
    case 'Лабораторна':
      return 'lab';
    case 'Практична':
      return 'practice';
    case 'Іспит':
      return 'exam';
  }
}

export function getTaskBadgeProps(
  status: TaskStatus,
  deadlineLabel: string,
): { variant: BadgeVariant; label: string } {
  switch (status) {
    case 'submitted':
      return { variant: 'success', label: 'Здано' };
    case 'urgent':
      return { variant: 'warning', label: deadlineLabel };
    case 'overdue':
      return { variant: 'error', label: 'Протерміновано' };
    case 'upcoming':
      return { variant: 'neutral', label: deadlineLabel };
  }
}
