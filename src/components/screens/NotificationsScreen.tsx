import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { NotificationItem, NotificationSettings, ScreenId } from '../../types/edhub';
import { Badge, BadgeVariant } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Checkbox } from '../ui/Checkbox';
import { SegmentedControl } from '../ui/SegmentedControl';

interface NotificationsScreenProps {
  notifications: NotificationItem[];
  notificationSettings: NotificationSettings;
  onToggleRead: (id: string) => void;
  onMarkAllRead: () => void;
  onUpdateNotificationSettings: (updated: NotificationSettings) => void;
  onNavigate: (screen: ScreenId) => void;
}

const VARIANT_META: Record<
  NotificationItem['variant'],
  { badgeVariant: BadgeVariant; label: string }
> = {
  info: { badgeVariant: 'info', label: 'ВНС Інфо' },
  warning: { badgeVariant: 'warning', label: 'Дедлайн' },
  success: { badgeVariant: 'success', label: 'Оцінка' },
  error: { badgeVariant: 'error', label: 'Терміново' },
};

export const NotificationsScreen: React.FC<NotificationsScreenProps> = ({
  notifications,
  notificationSettings,
  onToggleRead,
  onMarkAllRead,
  onUpdateNotificationSettings,
  onNavigate,
}) => {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const visibleNotifications =
    filter === 'unread'
      ? notifications.filter((n) => !n.read)
      : notifications;

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6">
      {/* VNS Info Banner */}
      <section
        aria-label="Інформаційна плашка ВНС"
        className="rounded-lg border border-[#0369A1]/30 bg-[#E0F2FE] px-5 py-4 flex flex-wrap items-center justify-between gap-4 text-[#0369A1]"
      >
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-[13px] leading-[18px] font-semibold">
              Синхронізація з віртуальним навчальним середовищем (vns.lpnu.ua) активна
            </p>
            <p className="mt-0.5 text-[12px] leading-[18px]">
              Отримуйте сповіщення про нові оцінки, коментарі викладачів та наближення дедлайнів лабораторних робіт.
            </p>
          </div>
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onNavigate('tasks')}
        >
          До завдань
        </Button>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Notifications Feed */}
        <section
          aria-labelledby="notifications-feed-heading"
          className="lg:col-span-8 rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] overflow-hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-[#CBD5E1]">
            <div className="flex items-center gap-3">
              <h2
                id="notifications-feed-heading"
                className="text-[15px] leading-6 font-semibold text-[#0F172A]"
              >
                Стрічка сповіщень
              </h2>
              <SegmentedControl<'all' | 'unread'>
                ariaLabel="Фільтр сповіщень"
                value={filter}
                onChange={setFilter}
                options={[
                  { value: 'all', label: 'Усі' },
                  { value: 'unread', label: `Непрочитані (${unreadCount})` },
                ]}
              />
            </div>

            <Button
              variant="text"
              size="sm"
              disabled={unreadCount === 0}
              onClick={onMarkAllRead}
            >
              Позначити всі прочитаними
            </Button>
          </div>

          {visibleNotifications.length === 0 ? (
            <div className="py-12 px-6 text-center">
              <p className="text-[14px] font-medium text-[#0F172A]">
                Непрочитаних сповіщень немає
              </p>
              <p className="mt-1 text-[12px] text-[#475569]">
                Усі повідомлення від ВНС та університету переглянуто.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#CBD5E1]">
              {visibleNotifications.map((item) => {
                const meta = VARIANT_META[item.variant];
                return (
                  <article
                    key={item.id}
                    className={`p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 transition-colors ${
                      item.read ? 'bg-[#FFFFFF]' : 'bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="pl-3.5 border-l-2 border-[#0369A1] space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={meta.badgeVariant}>{meta.label}</Badge>
                        <span className="font-mono text-[11px] text-[#475569]">
                          {item.timestamp} · {item.source}
                        </span>
                      </div>
                      <h3
                        className={`text-[14px] leading-5 text-[#0F172A] ${
                          item.read ? 'font-medium' : 'font-semibold'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="text-[13px] leading-[19px] text-[#475569]">
                        {item.message}
                      </p>
                    </div>

                    <div className="shrink-0">
                      <Button
                        variant="text"
                        size="sm"
                        onClick={() => onToggleRead(item.id)}
                      >
                        {item.read ? 'Позначити новим' : 'Прочитано'}
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Quick Notification Preferences */}
        <aside
          aria-labelledby="notifications-prefs-heading"
          className="lg:col-span-4 rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] p-5 space-y-4"
        >
          <h2
            id="notifications-prefs-heading"
            className="text-[15px] leading-6 font-semibold text-[#0F172A]"
          >
            Канали сповіщень
          </h2>
          <div className="space-y-3">
            <Checkbox
              checked={notificationSettings.deadlineReminders}
              onChange={(checked) =>
                onUpdateNotificationSettings({
                  ...notificationSettings,
                  deadlineReminders: checked,
                })
              }
              label="Дедлайни за 24 години"
            />
            <Checkbox
              checked={notificationSettings.scheduleChanges}
              onChange={(checked) =>
                onUpdateNotificationSettings({
                  ...notificationSettings,
                  scheduleChanges: checked,
                })
              }
              label="Зміни у розкладі"
            />
            <Checkbox
              checked={notificationSettings.vnsGrades}
              onChange={(checked) =>
                onUpdateNotificationSettings({
                  ...notificationSettings,
                  vnsGrades: checked,
                })
              }
              label="Оцінки з ВНС"
            />
            <Checkbox
              checked={notificationSettings.universityNews}
              onChange={(checked) =>
                onUpdateNotificationSettings({
                  ...notificationSettings,
                  universityNews: checked,
                })
              }
              label="Новини університету"
            />
          </div>
        </aside>
      </div>
    </div>
  );
};
