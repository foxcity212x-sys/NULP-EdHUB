import React, { useState } from 'react';
import {
  NewsItem,
  NotificationSettings,
  ScreenId,
  StudentProfile,
} from '../../types/edhub';
import { GROUPS_LIST, INSTITUTES } from '../../data/mockData';
import { Button } from '../ui/Button';
import { Checkbox } from '../ui/Checkbox';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';

interface ProfileScreenProps {
  student: StudentProfile;
  notificationSettings: NotificationSettings;
  news: NewsItem[];
  onSaveProfile: (updated: StudentProfile) => void;
  onUpdateNotificationSettings: (updated: NotificationSettings) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  student,
  notificationSettings,
  news,
  onSaveProfile,
  onUpdateNotificationSettings,
  onNavigate,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<StudentProfile>(student);
  const [formError, setFormError] = useState<string | undefined>(undefined);

  const handleStartEdit = () => {
    setDraft(student);
    setFormError(undefined);
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setDraft(student);
    setFormError(undefined);
    setIsEditing(false);
  };

  const handleApplyChanges = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.lastName.trim() || !draft.firstName.trim()) {
      setFormError('Прізвище та ім’я є обов’язковими полями');
      return;
    }
    onSaveProfile({
      ...draft,
      lastName: draft.lastName.trim(),
      firstName: draft.firstName.trim(),
      middleName: draft.middleName.trim(),
    });
    setIsEditing(false);
    setFormError(undefined);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left column: Profile form + Notification settings */}
      <div className="lg:col-span-8 space-y-6">
        <section
          aria-labelledby="profile-form-heading"
          className={`rounded-lg border bg-[#FFFFFF] p-6 ${
            isEditing ? 'border-[#2563EB]' : 'border-[#CBD5E1]'
          }`}
        >
          <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-[#CBD5E1]">
            <div>
              <h2
                id="profile-form-heading"
                className="text-[15px] leading-6 font-semibold text-[#0F172A]"
              >
                Особисті дані студента
              </h2>
              <p className="font-mono text-[11px] leading-[16px] text-[#475569]">
                Студентський квиток: {student.studentId} · {student.email}
              </p>
            </div>
          </div>

          <form onSubmit={handleApplyChanges} className="space-y-4" noValidate>
            <Input
              label="Прізвище"
              value={isEditing ? draft.lastName : student.lastName}
              onChange={(val) => setDraft((prev) => ({ ...prev, lastName: val }))}
              disabled={!isEditing}
              error={formError && !draft.lastName.trim() ? formError : undefined}
            />

            <Input
              label="Ім’я"
              value={isEditing ? draft.firstName : student.firstName}
              onChange={(val) => setDraft((prev) => ({ ...prev, firstName: val }))}
              disabled={!isEditing}
              error={formError && !draft.firstName.trim() ? formError : undefined}
            />

            <Input
              label="По-батькові"
              value={isEditing ? draft.middleName : student.middleName}
              onChange={(val) => setDraft((prev) => ({ ...prev, middleName: val }))}
              disabled={!isEditing}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Інститут"
                value={isEditing ? draft.institute : student.institute}
                options={INSTITUTES.map((i) => ({ value: i, label: i }))}
                disabled={!isEditing}
                onChange={(val) => setDraft((prev) => ({ ...prev, institute: val }))}
              />

              <Select
                label="Група"
                value={isEditing ? draft.group : student.group}
                options={GROUPS_LIST.map((g) => ({ value: g, label: g }))}
                disabled={!isEditing}
                onChange={(val) => setDraft((prev) => ({ ...prev, group: val }))}
              />
            </div>

            <div className="pt-3 flex items-center justify-end gap-3">
              {!isEditing ? (
                <Button variant="text" onClick={handleStartEdit}>
                  Внести зміни
                </Button>
              ) : (
                <>
                  <Button variant="text" onClick={handleCancelEdit}>
                    Скасувати
                  </Button>
                  <Button type="submit" variant="primary">
                    Застосувати зміни
                  </Button>
                </>
              )}
            </div>
          </form>
        </section>

        {/* Notification settings */}
        <section
          aria-labelledby="profile-notif-settings-heading"
          className="rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] p-6 space-y-4"
        >
          <h2
            id="profile-notif-settings-heading"
            className="text-[15px] leading-6 font-semibold text-[#0F172A]"
          >
            Налаштування сповіщень
          </h2>

          <div className="space-y-3.5">
            <Checkbox
              checked={notificationSettings.deadlineReminders}
              onChange={(checked) =>
                onUpdateNotificationSettings({
                  ...notificationSettings,
                  deadlineReminders: checked,
                })
              }
              label="Нагадування про дедлайни за 24 години"
              description="Сповіщення про лабораторні та РГР, термін здачі яких спливає завтра."
            />

            <Checkbox
              checked={notificationSettings.scheduleChanges}
              onChange={(checked) =>
                onUpdateNotificationSettings({
                  ...notificationSettings,
                  scheduleChanges: checked,
                })
              }
              label="Зміни у розкладі занять"
              description="Попередження про перенесення пар або зміну аудиторії."
            />

            <Checkbox
              checked={notificationSettings.vnsGrades}
              onChange={(checked) =>
                onUpdateNotificationSettings({
                  ...notificationSettings,
                  vnsGrades: checked,
                })
              }
              label="Нові оцінки у ВНС"
              description="Миттєві сповіщення після перевірки робіт викладачами на vns.lpnu.ua."
            />

            <Checkbox
              checked={notificationSettings.universityNews}
              onChange={(checked) =>
                onUpdateNotificationSettings({
                  ...notificationSettings,
                  universityNews: checked,
                })
              }
              label="Оголошення та події НУ «Львівська політехніка»"
              description="Інформування про олімпіади, консультації та графік сесії."
            />
          </div>
        </section>
      </div>

      {/* Right column: Latest News */}
      <aside
        aria-labelledby="profile-news-heading"
        className="lg:col-span-4 rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] overflow-hidden"
      >
        <div className="flex items-center justify-between gap-2 px-5 py-4 border-b border-[#CBD5E1]">
          <h2
            id="profile-news-heading"
            className="text-[15px] leading-6 font-semibold text-[#0F172A]"
          >
            Останні новини
          </h2>
          <Button
            variant="text"
            size="sm"
            onClick={() => onNavigate('news')}
          >
            Стрічка НУ ЛП
          </Button>
        </div>

        <div className="p-5 space-y-4">
          {news.slice(0, 3).map((item) => (
            <article
              key={item.id}
              className="pl-3 border-l-2 border-[#0369A1]"
            >
              <p className="font-mono text-[11px] leading-[18px] text-[#2563EB]">
                {item.date} · {item.category}
              </p>
              <h3 className="mt-0.5 text-[13px] leading-[18px] font-medium text-[#0F172A]">
                {item.title}
              </h3>
            </article>
          ))}
        </div>
      </aside>
    </div>
  );
};
