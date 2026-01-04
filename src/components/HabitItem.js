import React, { useContext } from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  Alert,
} from 'react-native';
import { HabitContext } from '../context/HabitContext';
import { COLORS } from '../utils/constants';

export default function HabitItem({ habit }) {
  const { toggleHabit, deleteHabit, editHabit } = useContext(HabitContext);
  const today = new Date().toDateString();
  const done = habit.completedDates.includes(today);

  const onLongPress = () => {
    Alert.alert(
      habit.title,
      'Manage habit',
      [
        {
          text: 'Rename',
          onPress: () => editHabit(habit.id, habit.title + ' ✏️'),
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteHabit(habit.id),
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  return (
    <TouchableOpacity
      onPress={() => toggleHabit(habit.id)}
      onLongPress={onLongPress}
      style={[
        styles.card,
        done && styles.cardDone,
      ]}
    >
      <View>
        <Text
          style={[
            styles.title,
            done && styles.doneText,
          ]}
        >
          {habit.title}
        </Text>
        <Text style={styles.status}>
          {done ? 'Completed today ✓' : 'Tap to complete'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  cardDone: {
    borderLeftColor: COLORS.success,
    opacity: 0.85,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  doneText: {
    textDecorationLine: 'line-through',
    color: COLORS.muted,
  },
  status: {
    marginTop: 6,
    fontSize: 12,
    color: COLORS.muted,
  },
});
