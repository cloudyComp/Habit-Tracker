import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { HabitContext } from '../context/HabitContext';
import { useDailyProgress, useWeeklyProgress } from '../hooks/useProgress';

export default function ProgressSummary() {
  const { habits } = useContext(HabitContext);

  const daily = useDailyProgress(habits);
  const weekly = useWeeklyProgress(habits);

  return (
    <View style={styles.card}>
      <Text style={styles.label}>Today's Progress</Text>
      <Text style={styles.value}>{daily}%</Text>

      <Text style={styles.weekly}>
        Weekly Progress: {weekly}%
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  label: {
    color: '#6B7280',
    fontSize: 14,
  },
  value: {
    fontSize: 28,
    fontWeight: '700',
    marginVertical: 4,
  },
  weekly: {
    marginTop: 6,
    color: '#4F46E5',
    fontWeight: '600',
  },
});
