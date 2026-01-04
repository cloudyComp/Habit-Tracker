import React, { useContext, useState } from 'react';
import {
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import { HabitContext } from '../context/HabitContext';
import { useNotifications } from '../hooks/useNotifications';
import { COLORS } from '../utils/constants';

export default function AddHabitScreen({ onBack }) {
  const { addHabit } = useContext(HabitContext);
  const { scheduleDailyReminder } = useNotifications();

  const [title, setTitle] = useState('');
  const [time, setTime] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  // =========================
  // SAVE HANDLER
  // =========================
  const save = () => {
    if (!title.trim()) {
      Alert.alert('Invalid', 'Habit name cannot be empty');
      return;
    }

    const habitTitle = title.trim();
    const hour = time.getHours();
    const minute = time.getMinutes();

    // 1️⃣ tambah habit (instan)
    addHabit(habitTitle);

    // 2️⃣ langsung kembali ke home
    onBack();

    // 3️⃣ jadwalkan notif (tidak nahan UI)
    scheduleDailyReminder(habitTitle, hour, minute);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.title}>New Habit</Text>

      <TextInput
        placeholder="e.g. Drink water"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      {/* TIME PICKER */}
      <TouchableOpacity
        style={styles.timeButton}
        onPress={() => setShowPicker(true)}
      >
        <Text style={styles.timeText}>
          Reminder: {time.getHours().toString().padStart(2, '0')}:
          {time.getMinutes().toString().padStart(2, '0')}
        </Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={time}
          mode="time"
          is24Hour={true}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(event, selectedTime) => {
            setShowPicker(false);
            if (selectedTime) {
              setTime(selectedTime);
            }
          }}
        />
      )}

      <TouchableOpacity style={styles.save} onPress={save}>
        <Text style={styles.saveText}>Save Habit</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onBack}>
        <Text style={styles.cancel}>Cancel</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 20,
    color: COLORS.text,
  },
  input: {
    color: COLORS.text,
    backgroundColor: COLORS.card,
    padding: 16,
    borderRadius: 14,
    fontSize: 16,
    marginBottom: 16,
  },
  timeButton: {
    backgroundColor: COLORS.card,
    padding: 14,
    borderRadius: 14,
    marginBottom: 20,
  },
  timeText: {
    fontSize: 15,
    color: 'black',
  },
  save: {
    backgroundColor: COLORS.primary,
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  saveText: {
    color: 'blue',
    fontWeight: '600',
    fontSize: 16,
  },
  cancel: {
    textAlign: 'center',
    marginTop: 16,
    color: COLORS.muted,
  },
});
