export const WEEKDAY_LABELS = [
  "日",
  "月",
  "火",
  "水",
  "木",
  "金",
  "土",
] as const;

export const MONTH_LABELS = [
  "1月",
  "2月",
  "3月",
  "4月",
  "5月",
  "6月",
  "7月",
  "8月",
  "9月",
  "10月",
  "11月",
  "12月",
] as const;

// Firestore に保存する日付キー（YYYY-MM-DD）。
// 既存データとの互換のため UTC 基準（toISOString）を維持する。
export const toDateKey = (date: Date): string =>
  date.toISOString().split("T")[0];

// 「7/2 (木)」形式の表示用文字列
export const formatMonthDayWithWeekday = (date: Date): string =>
  `${date.getMonth() + 1}/${date.getDate()} (${WEEKDAY_LABELS[date.getDay()]})`;
