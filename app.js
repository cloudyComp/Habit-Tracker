import React from 'react';
import { HabitProvider } from './src/context/HabitContext';
import HomeScreen from './src/screens/HomeScreen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Notifications from 'expo-notifications';

// 🔔 Notification handler (tetap)
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  return (
    <SafeAreaProvider>
      <HabitProvider>
        <HomeScreen />
      </HabitProvider>
    </SafeAreaProvider>
  );
}
