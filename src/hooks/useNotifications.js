import * as Notifications from 'expo-notifications';
import { Alert, Platform } from 'react-native';

export const useNotifications = () => {
  // =========================
  // REQUEST PERMISSION
  // =========================
  const requestPermission = async () => {
    if (Platform.OS === 'web') return false;

    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();

    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } =
        await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      Alert.alert(
        'Notification Disabled',
        'Aktifkan notifikasi di pengaturan HP'
      );
      return false;
    }

    return true;
  };

  // =========================
  // DAILY REMINDER
  // =========================
  const scheduleDailyReminder = async (
    habitTitle,
    hour,
    minute
  ) => {
    const granted = await requestPermission();
    if (!granted) return;

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Habit Reminder',
        body: `Jangan lupa: ${habitTitle}`,
      },
      trigger: {
        hour,
        minute,
        repeats: true,
      },
    });
  };

  // =========================
  // TEST NOTIFICATION (5s)
  // =========================
  const sendTestNotification = async () => {
    const granted = await requestPermission();
    if (!granted) return;

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Test Notification',
        body: 'Jika ini muncul, notifikasi BERHASIL ✅',
      },
      trigger: {
        seconds: 5,
      },
    });
  };

  return {
    requestPermission,
    scheduleDailyReminder,
    sendTestNotification,
  };
};
