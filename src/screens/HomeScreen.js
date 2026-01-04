import React, { useContext, useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { HabitContext } from '../context/HabitContext';
import HabitRow from '../components/HabitRow';
import { useNotifications } from '../hooks/useNotifications';
import { COLORS, HABIT_COLORS } from '../utils/constants';
import AddHabitScreen from './AddHabitScreen';

export default function HomeScreen() {
  const { habits } = useContext(HabitContext);
  const {
    requestPermission,
    sendTestNotification, // ⬅️ TEST BUTTON
  } = useNotifications();

  const [screen, setScreen] = useState('home');
  const insets = useSafeAreaInsets();

  useEffect(() => {
    requestPermission();
  }, []);

  if (screen === 'add') {
    return <AddHabitScreen onBack={() => setScreen('home')} />;
  }

  return (
    <SafeAreaView
      style={[
        styles.container,
        { paddingTop: insets.top + 8 },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Habits</Text>

        <TouchableOpacity onPress={() => setScreen('add')}>
          <Text style={styles.add}>＋</Text>
        </TouchableOpacity>
      </View>

      {/* 🔔 TEST NOTIFICATION BUTTON */}
      <TouchableOpacity
        onPress={sendTestNotification}
        style={styles.testButton}
      >
        <Text style={styles.testText}>
          🔔 Test Notification (5s)
        </Text>
      </TouchableOpacity>

      {/* Habit List */}
      <FlatList
        data={habits}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <HabitRow
            habit={item}
            color={HABIT_COLORS[index % HABIT_COLORS.length]}
          />
        )}
        ItemSeparatorComponent={() => (
          <View style={styles.separator} />
        )}
        contentContainerStyle={{ paddingBottom: 16 }}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No habits yet. Tap + to add one 🌱
          </Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingHorizontal: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
  },
  add: {
    fontSize: 26,
    color: COLORS.text,
  },
  testButton: {
    backgroundColor: COLORS.card,
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'center',
  },
  testText: {
    color: COLORS.text,
    fontWeight: '600',
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    color: COLORS.muted,
  },
});
