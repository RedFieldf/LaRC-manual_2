const startOfDay = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

// ★★★ 過去日判定ロジック ★★★
export const isPastDate = (target: Date): boolean =>
  startOfDay(target) < startOfDay(new Date());
