/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { PageHeader } from './components/PageHeader';
import { Sidebar } from './components/Sidebar';
import { SubmitWorkModal } from './components/SubmitWorkModal';
import { Toast } from './components/ui/Toast';
import { DashboardScreen } from './components/screens/DashboardScreen';
import { NewsScreen } from './components/screens/NewsScreen';
import { NotificationsScreen } from './components/screens/NotificationsScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { ScheduleScreen } from './components/screens/ScheduleScreen';
import { TasksScreen } from './components/screens/TasksScreen';
import {
  COURSES_DATA,
  INITIAL_NOTIFICATIONS,
  INITIAL_NOTIFICATION_SETTINGS,
  INITIAL_STUDENT_PROFILE,
  INITIAL_TASKS,
  NEWS_DATA,
  SCHEDULE_DATA,
} from './data/mockData';
import {
  NotificationItem,
  NotificationSettings,
  ScreenId,
  StudentProfile,
  TaskItem,
  WeekType,
} from './types/edhub';

const SCREEN_TITLES: Record<ScreenId, string> = {
  home: 'Головна',
  schedule: 'Мій розклад',
  tasks: 'Мої завдання',
  profile: 'Профіль',
  notifications: 'Сповіщення',
  news: 'Новини',
};

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('home');
  const [student, setStudent] = useState<StudentProfile>(INITIAL_STUDENT_PROFILE);
  const [weekType, setWeekType] = useState<WeekType>('Чисельник');
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS,
  );
  const [notificationSettings, setNotificationSettings] =
    useState<NotificationSettings>(INITIAL_NOTIFICATION_SETTINGS);

  const [submitModal, setSubmitModal] = useState<{
    open: boolean;
    taskId: string;
  }>({ open: false, taskId: '' });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage(null);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const handleOpenSubmitModal = (taskId: string) => {
    setSubmitModal({ open: true, taskId });
  };

  const handleCloseSubmitModal = () => {
    setSubmitModal({ open: false, taskId: '' });
  };

  const handleSubmitAssignment = ({
    taskId,
    githubUrl,
  }: {
    taskId: string;
    githubUrl: string;
  }) => {
    const submittedTask = tasks.find((t) => t.id === taskId);

    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status: 'submitted',
              githubUrl,
              submittedAt: '14.11.2026',
            }
          : task,
      ),
    );

    if (submittedTask) {
      setNotifications((prev) => [
        {
          id: `notif-submit-${Date.now()}`,
          title: `Роботу здано: ${submittedTask.title}`,
          message: `Посилання на репозиторій (${githubUrl}) для дисципліни «${submittedTask.subject}» успішно передано у ВНС.`,
          timestamp: '14.11 · Щойно',
          variant: 'success',
          read: false,
          source: 'NULP EdHUB',
        },
        ...prev,
      ]);
    }

    handleCloseSubmitModal();
    showToast(
      submittedTask
        ? `Роботу «${submittedTask.title}» успішно відправлено!`
        : 'Роботу успішно відправлено!',
    );
  };

  const handleSaveProfile = (updated: StudentProfile) => {
    setStudent(updated);
    showToast('Зміни профілю збережено!');
  };

  const handleUpdateNotificationSettings = (updated: NotificationSettings) => {
    setNotificationSettings(updated);
    showToast('Налаштування сповіщень оновлено!');
  };

  const handleToggleNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, read: !item.read } : item,
      ),
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
    showToast('Усі сповіщення позначено як прочитані');
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const headerAction =
    activeScreen === 'home' ||
    activeScreen === 'schedule' ||
    activeScreen === 'tasks'
      ? { label: 'Перехід до ВНС', href: 'https://vns.lpnu.ua' }
      : activeScreen === 'news'
        ? { label: 'Перехід до новин', href: 'https://lpnu.ua/news' }
        : undefined;

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] text-[#0F172A]">
      <Sidebar
        activeScreen={activeScreen}
        onNavigate={setActiveScreen}
        student={student}
        unreadNotificationsCount={unreadCount}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <PageHeader
          title={SCREEN_TITLES[activeScreen]}
          student={student}
          weekType={weekType}
          actionLabel={headerAction?.label}
          actionHref={headerAction?.href}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 px-5 sm:px-8 py-6">
          <div className="max-w-[1200px] mx-auto">
            {activeScreen === 'home' && (
              <DashboardScreen
                schedule={SCHEDULE_DATA}
                tasks={tasks}
                courses={COURSES_DATA}
                news={NEWS_DATA}
                weekType={weekType}
                group={student.group}
                onNavigate={setActiveScreen}
                onOpenSubmitModal={handleOpenSubmitModal}
              />
            )}

            {activeScreen === 'schedule' && (
              <ScheduleScreen
                schedule={SCHEDULE_DATA}
                student={student}
                weekType={weekType}
                onWeekTypeChange={setWeekType}
              />
            )}

            {activeScreen === 'tasks' && (
              <TasksScreen
                tasks={tasks}
                courses={COURSES_DATA}
                onOpenSubmitModal={handleOpenSubmitModal}
              />
            )}

            {activeScreen === 'profile' && (
              <ProfileScreen
                student={student}
                notificationSettings={notificationSettings}
                news={NEWS_DATA}
                onSaveProfile={handleSaveProfile}
                onUpdateNotificationSettings={handleUpdateNotificationSettings}
                onNavigate={setActiveScreen}
              />
            )}

            {activeScreen === 'notifications' && (
              <NotificationsScreen
                notifications={notifications}
                notificationSettings={notificationSettings}
                onToggleRead={handleToggleNotificationRead}
                onMarkAllRead={handleMarkAllRead}
                onUpdateNotificationSettings={handleUpdateNotificationSettings}
                onNavigate={setActiveScreen}
              />
            )}

            {activeScreen === 'news' && <NewsScreen news={NEWS_DATA} />}
          </div>
        </main>
      </div>

      <SubmitWorkModal
        isOpen={submitModal.open}
        tasks={tasks}
        initialTaskId={submitModal.taskId}
        onClose={handleCloseSubmitModal}
        onSubmit={handleSubmitAssignment}
      />

      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      )}
    </div>
  );
}
