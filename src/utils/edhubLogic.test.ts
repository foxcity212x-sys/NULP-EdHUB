import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateDisciplineProgress,
  canSubmitAssignment,
  countUrgentTasks,
  filterScheduleItems,
  filterTasks,
  validateGithubUrl,
} from './edhubLogic';
import { COURSES_DATA, INITIAL_TASKS, SCHEDULE_DATA } from '../data/mockData';

test('validateGithubUrl rejects empty and non-GitHub URLs', () => {
  assert.equal(validateGithubUrl('').valid, false);
  assert.equal(validateGithubUrl('not-a-url').valid, false);
  assert.equal(validateGithubUrl('https://gitlab.com/user/repo').valid, false);
  assert.equal(validateGithubUrl('https://github.com/onlyuser').valid, false);
});

test('validateGithubUrl accepts valid GitHub repository URLs', () => {
  assert.equal(
    validateGithubUrl('https://github.com/student/lmv-lab3').valid,
    true,
  );
  assert.equal(
    validateGithubUrl('https://github.com/lpnu-pz22/os-rgr/tree/main').valid,
    true,
  );
});

test('canSubmitAssignment requires non-empty task, url, and checked confirmation', () => {
  assert.equal(
    canSubmitAssignment({ taskId: 't1', url: '', confirmed: true }),
    false,
  );
  assert.equal(
    canSubmitAssignment({
      taskId: 't1',
      url: 'https://github.com/a/b',
      confirmed: false,
    }),
    false,
  );
  assert.equal(
    canSubmitAssignment({
      taskId: '',
      url: 'https://github.com/a/b',
      confirmed: true,
    }),
    false,
  );
  assert.equal(
    canSubmitAssignment({
      taskId: 't1',
      url: 'https://github.com/a/b',
      confirmed: true,
    }),
    true,
  );
});

test('filterTasks handles search query, status tabs, and course filter', () => {
  const urgent = filterTasks(INITIAL_TASKS, {
    search: '',
    tab: 'urgent',
    courseId: 'all',
  });
  assert.ok(urgent.length >= 2);
  assert.ok(
    urgent.every((t) => t.status === 'urgent' || t.status === 'overdue'),
  );

  const submitted = filterTasks(INITIAL_TASKS, {
    search: '',
    tab: 'submitted',
    courseId: 'all',
  });
  assert.ok(submitted.every((t) => t.status === 'submitted'));

  const empty = filterTasks(INITIAL_TASKS, {
    search: 'nonexistent-query-xyz',
    tab: 'all',
    courseId: 'all',
  });
  assert.equal(empty.length, 0);

  const byCourse = filterTasks(INITIAL_TASKS, {
    search: '',
    tab: 'all',
    courseId: 'lmv',
  });
  assert.ok(byCourse.length >= 2);
  assert.ok(byCourse.every((t) => t.courseId === 'lmv'));
});

test('filterScheduleItems respects weekType Numerator vs Denominator', () => {
  const numItems = filterScheduleItems(SCHEDULE_DATA, {
    weekType: 'Чисельник',
    group: 'ПЗ-22',
  });
  const denItems = filterScheduleItems(SCHEDULE_DATA, {
    weekType: 'Знаменник',
    group: 'ПЗ-22',
  });

  assert.ok(
    numItems.some((item) => item.id === 'sch-thu-1'),
    'Numerator should include sch-thu-1',
  );
  assert.ok(
    !denItems.some((item) => item.id === 'sch-thu-1'),
    'Denominator should exclude Numerator-only lesson',
  );
  assert.ok(
    denItems.some((item) => item.id === 'sch-mon-3'),
    'Denominator should include sch-mon-3',
  );
});

test('calculateDisciplineProgress computes accurate completion percentages', () => {
  const progress = calculateDisciplineProgress(COURSES_DATA, INITIAL_TASKS);
  const arch = progress.find((p) => p.courseId === 'arch');
  assert.ok(arch);
  assert.equal(arch.completedCount, 1);
  assert.equal(arch.totalCount, 1);
  assert.equal(arch.percent, 100);
  assert.equal(arch.averageGrade, 92);

  const lmv = progress.find((p) => p.courseId === 'lmv');
  assert.ok(lmv);
  assert.equal(lmv.completedCount, 1);
  assert.equal(lmv.totalCount, 2);
  assert.equal(lmv.percent, 50);
});

test('countUrgentTasks counts urgent and overdue items', () => {
  assert.equal(countUrgentTasks(INITIAL_TASKS), 2);
});
