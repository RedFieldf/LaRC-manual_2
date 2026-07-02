// 月初の曜日分だけ null（空セル）を先頭に詰めた、カレンダー描画用のセル一覧
export const buildCalendarDays = (selectedDate: Date): (Date | null)[] => {
  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const leadingBlanks = Array.from(
    { length: firstDay.getDay() },
    (): null => null,
  );
  const dates = Array.from(
    { length: lastDay.getDate() },
    (_, i) => new Date(year, month, i + 1),
  );
  return [...leadingBlanks, ...dates];
};

export const addMonths = (date: Date, diff: number): Date => {
  const next = new Date(date);
  next.setMonth(next.getMonth() + diff);
  return next;
};
