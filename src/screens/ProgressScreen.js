import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { HabitContext } from '../context/HabitContext';
import { useDailyProgress, useWeeklyProgress } from '../hooks/useProgress';
import { COLORS } from '../utils/constants';

export default function ProgressSummary() {
  const { habits } = useContext(HabitContext);
  const daily = useDailyProgress(habits);
  const weekly = useWeeklyProgress(habits);

  return (
    <View style={styles.card}>
      <Text style={styles.label}>Progress</Text>

      <View style={styles.row}>
        <View style={styles.block}>
          <Text style={styles.value}>{daily}%</Text>
          <Text style={styles.caption}>Today</Text>
        </View>
        <View style={styles.block}>
          <Text style={styles.value}>{weekly}%</Text>
          <Text style={styles.caption}>This week</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
  },
  label: {
    color: COLORS.muted,
    marginBottom: 12,
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  block: {
    alignItems: 'center',
    flex: 1,
  },
  value: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.primary,
  },
  caption: {
    color: COLORS.muted,
    marginTop: 4,
  },
});
