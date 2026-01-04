import React, { createContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const HabitContext = createContext();

export const HabitProvider = ({ children }) => {
  const [habits, setHabits] = useState([]);

  // =========================
  // LOAD DATA (ON START)
  // =========================
  useEffect(() => {
    const loadHabits = async () => {
      try {
        const stored = await AsyncStorage.getItem('habits');
        if (stored) {
          setHabits(JSON.parse(stored));
        }
      } catch (e) {
        console.log('Failed to load habits', e);
      }
    };
    loadHabits();
  }, []);

  // =========================
  // SAVE DATA (ON CHANGE)
  // =========================
  useEffect(() => {
    const saveHabits = async () => {
      try {
        await AsyncStorage.setItem('habits', JSON.stringify(habits));
      } catch (e) {
        console.log('Failed to save habits', e);
      }
    };
    saveHabits();
  }, [habits]);

  // =========================
  // ADD HABIT
  // =========================
  const addHabit = (title = 'New Habit') => {
    const newHabit = {
      id: Date.now().toString(),
      title,
      completedDates: [],
    };
    setHabits((prev) => [...prev, newHabit]);
  };

  // =========================
  // TOGGLE HABIT BY DATE
  // (dipakai oleh weekly dots)
  // =========================
  const toggleHabitByDate = (id, dateString) => {
    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id !== id) return habit;

        const isDone = habit.completedDates.includes(dateString);

        return {
          ...habit,
          completedDates: isDone
            ? habit.completedDates.filter((d) => d !== dateString)
            : [...habit.completedDates, dateString],
        };
      })
    );
  };

  // =========================
  // EDIT HABIT TITLE (OPTIONAL)
  // =========================
  const editHabit = (id, newTitle) => {
    setHabits((prev) =>
      prev.map((h) =>
        h.id === id ? { ...h, title: newTitle } : h
      )
    );
  };

  // =========================
  // DELETE HABIT (OPTIONAL)
  // =========================
  const deleteHabit = (id) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  };

  // =========================
  // RESET ALL DATA (DEMO SAVER)
  // =========================
  const resetHabits = async () => {
    try {
      await AsyncStorage.removeItem('habits');
      setHabits([]);
    } catch (e) {
      console.log('Failed to reset habits', e);
    }
  };

  return (
    <HabitContext.Provider
      value={{
        habits,
        addHabit,
        toggleHabitByDate,
        editHabit,
        deleteHabit,
        resetHabits,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
};
