export const useDailyProgress = (habits) => {
  const today = new Date().toDateString();
  const done = habits.filter(h =>
    h.completedDates.includes(today)
  ).length;
  return habits.length ? Math.round((done / habits.length) * 100) : 0;
};

export const useWeeklyProgress = (habits) => {
  const days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toDateString();
  });

  const total = habits.length * 7;
  const done = habits.reduce(
    (sum, h) => sum + h.completedDates.filter(d => days.includes(d)).length,
    0
  );

  return total ? Math.round((done / total) * 100) : 0;
};
