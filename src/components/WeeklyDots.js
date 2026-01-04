import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { COLORS } from '../utils/constants';

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function WeeklyDots({ completedDates, color, onToggle }) {
  const days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d;
  });

  return (
    <View style={{ width: 110 }}>
      {/* Dots */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
        {days.map((date) => {
          const key = date.toDateString();
          const done = completedDates.includes(key);

          return (
            <Pressable
              key={key}
              onPress={() => onToggle(key)}
              hitSlop={10}   // ⬅️ INI KUNCI
            >
              <View
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: done ? color : COLORS.border,
                  opacity: done ? 1 : 0.4,
                }}
              />
            </Pressable>
          );
        })}
      </View>

      {/* Labels */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 4,
        }}
      >
        {DAYS.map((d, i) => (
          <Text
            key={i}
            style={{
              fontSize: 10,
              color: COLORS.muted,
              width: 12,
              textAlign: 'center',
            }}
          >
            {d}
          </Text>
        ))}
      </View>
    </View>
  );
}
