import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import type { DailyPrayerTimes } from '@/types/prayer';
import type { CongregationSettings } from '@/types/congregation';
import { getAllCongregationEventsForDay } from '@/services/congregation/congregationCalculator';

const CONGREGATION_CHANNEL_ID = 'congregation-alerts';
const NOTIFICATION_CATEGORY = 'congregation';

/** Notification ID prefixes — allows targeted cancellation */
const WARNING_PREFIX = 'cong-warning-';
const START_PREFIX = 'cong-start-';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
    priority: Notifications.AndroidNotificationPriority.MAX,
  }),
});

export async function initializeNotifications(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CONGREGATION_CHANNEL_ID, {
      name: 'Congregation Alerts',
      description: 'Time-sensitive alerts for local masjid congregation (jama\'ah)',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#0D5C63',
      sound: 'default',
      bypassDnd: false,
      enableVibrate: true,
      showBadge: true,
    });
  }

  const { status: existing } = await Notifications.getPermissionsAsync();
  let finalStatus = existing;

  if (existing !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync({
      ios: {
        allowAlert: true,
        allowBadge: true,
        allowSound: true,
      },
    });
    finalStatus = status;
  }

  await Notifications.setNotificationCategoryAsync(NOTIFICATION_CATEGORY, [
    {
      identifier: 'snooze',
      buttonTitle: 'Remind in 5 min',
      options: { opensAppToForeground: false },
    },
    {
      identifier: 'open',
      buttonTitle: 'Open',
      options: { opensAppToForeground: true },
    },
  ]);

  return finalStatus === 'granted';
}

function prayerDisplayName(prayer: string): string {
  return prayer.charAt(0).toUpperCase() + prayer.slice(1);
}

function buildNotificationContent(
  type: 'warning' | 'start',
  prayer: string,
  timeLabel: string
): Notifications.NotificationContentInput {
  const prayerName = prayerDisplayName(prayer);

  if (type === 'warning') {
    return {
      title: `Congregation Soon — ${prayerName}`,
      body: `${prayerName} jama'ah at ${timeLabel}. Get ready to head to the masjid.`,
      sound: 'default',
      priority: Notifications.AndroidNotificationPriority.MAX,
      categoryIdentifier: NOTIFICATION_CATEGORY,
      data: { type: 'congregation-warning', prayer },
      ...(Platform.OS === 'android' && { channelId: CONGREGATION_CHANNEL_ID }),
    };
  }

  return {
    title: `Congregation Now — ${prayerName}`,
    body: `${prayerName} jama'ah is starting now (${timeLabel}).`,
    sound: 'default',
    priority: Notifications.AndroidNotificationPriority.MAX,
    categoryIdentifier: NOTIFICATION_CATEGORY,
    data: { type: 'congregation-start', prayer },
    ...(Platform.OS === 'android' && { channelId: CONGREGATION_CHANNEL_ID }),
  };
}

export async function cancelCongregationNotifications(): Promise<void> {
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  const congregationIds = scheduled
    .filter(
      (n) =>
        n.identifier.startsWith(WARNING_PREFIX) ||
        n.identifier.startsWith(START_PREFIX)
    )
    .map((n) => n.identifier);

  await Promise.all(
    congregationIds.map((id) => Notifications.cancelScheduledNotificationAsync(id))
  );
}

export async function rescheduleCongregationNotifications(
  dailyTimes: DailyPrayerTimes,
  settings: CongregationSettings
): Promise<void> {
  await cancelCongregationNotifications();

  const now = new Date();
  const events = getAllCongregationEventsForDay(dailyTimes, settings);
  const locale = 'en-US';

  for (const event of events) {
    if (!event.enabled) continue;

    const timeLabel = event.congregationTime.toLocaleTimeString(locale, {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });

    if (event.warningTime && event.warningTime > now) {
      await Notifications.scheduleNotificationAsync({
        identifier: `${WARNING_PREFIX}${event.prayer}`,
        content: buildNotificationContent('warning', event.prayer, timeLabel),
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: event.warningTime,
          channelId: CONGREGATION_CHANNEL_ID,
        },
      });
    }

    if (event.congregationTime > now) {
      await Notifications.scheduleNotificationAsync({
        identifier: `${START_PREFIX}${event.prayer}`,
        content: buildNotificationContent('start', event.prayer, timeLabel),
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: event.congregationTime,
          channelId: CONGREGATION_CHANNEL_ID,
        },
      });
    }
  }
}

export async function getScheduledCongregationCount(): Promise<number> {
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  return scheduled.filter(
    (n) =>
      n.identifier.startsWith(WARNING_PREFIX) ||
      n.identifier.startsWith(START_PREFIX)
  ).length;
}
