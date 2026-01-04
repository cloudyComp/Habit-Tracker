import React, { useContext } from 'react';
import { View, Text, Alert, Pressable } from 'react-native';
import WeeklyDots from './WeeklyDots';
import { HabitContext } from '../context/HabitContext';
import { COLORS } from '../utils/constants';

export default function HabitRow({ habit, color }) {
  const { toggleHabitByDate, editHabit, deleteHabit } =
    useContext(HabitContext);

  const handleRename = () => {
    Alert.prompt(
      'Rename Habit',
      'Masukkan nama baru',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Save',
          onPress: (text) => {
            if (!text || !text.trim()) return;
            editHabit(habit.id, text.trim());
          },
        },
      ],
      'plain-text',
      habit.title
    );
  };

  const handleLongPress = () => {
    Alert.alert(
      habit.title,
      'Pilih aksi',
      [
        { text: 'Rename', onPress: handleRename },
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
    <Pressable
      onLongPress={handleLongPress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
      }}
    >
      {/* Icon */}
      <View
        style={{
          width: 32,
          height: 32,
          borderRadius: 16,
          backgroundColor: color + '33',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 10,
        }}
      >
        <Text style={{ fontSize: 14 }}>💧</Text>
      </View>

      {/* Text */}
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.text }}>
          {habit.title}
        </Text>
        <Text style={{ fontSize: 11, color: '#F59E0B' }}>
          🔥 {habit.completedDates.length} days
        </Text>
      </View>

      {/* Weekly dots (tetap bisa diklik) */}
      <WeeklyDots
        completedDates={habit.completedDates}
        color={color}
        onToggle={(date) =>
          toggleHabitByDate(habit.id, date)
        }
      />
    </Pressable>
  );
}
