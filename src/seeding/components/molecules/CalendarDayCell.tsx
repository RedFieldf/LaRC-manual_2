import { toDateKey } from "@/shared/lib/date";
import type { SeedingRecord } from "../../types";

// カレンダーの日付セル。心筋細胞・コラーゲンの日別合計と件数を表示する
export function CalendarDayCell({
  date,
  allReservations,
  onSelect,
}: {
  date: Date;
  allReservations: SeedingRecord[];
  onSelect: (date: Date) => void;
}) {
  const dateStr = toDateKey(date);
  const dayReservations = allReservations.filter((r) => r.date === dateStr);

  // 合計計算
  const dayTotal = dayReservations.reduce(
    (acc, curr) => ({
      cell: acc.cell + (Number(curr.cellVol) || 0),
      collagen: acc.collagen + (Number(curr.collagenVol) || 0),
    }),
    { cell: 0, collagen: 0 },
  );

  const isToday = new Date().toDateString() === date.toDateString();
  const hasData = dayReservations.length > 0;

  return (
    <button
      onClick={() => onSelect(date)}
      className={`relative flex flex-col items-center justify-start pt-1 rounded-lg transition border shadow-sm h-24 ${isToday ? "bg-blue-50 border-blue-400 ring-2 ring-blue-200" : "bg-white border-gray-200 hover:bg-gray-50"}`}
    >
      <span
        className={`text-sm font-bold mb-1 ${
          date.getDay() === 0
            ? "text-red-500"
            : date.getDay() === 6
              ? "text-blue-500"
              : "text-gray-700"
        }`}
      >
        {date.getDate()}
      </span>

      {hasData && (
        <div className="w-full px-1 flex flex-col gap-0.5">
          {dayTotal.cell > 0 && (
            <span className="text-[9px] bg-teal-100 text-teal-800 px-1 rounded truncate w-full text-center font-bold">
              C: {dayTotal.cell}
            </span>
          )}
          {dayTotal.collagen > 0 && (
            <span className="text-[9px] bg-orange-100 text-orange-800 px-1 rounded truncate w-full text-center font-bold">
              Co: {dayTotal.collagen}
            </span>
          )}
          <span className="text-[8px] text-gray-400">
            {dayReservations.length}件
          </span>
        </div>
      )}
    </button>
  );
}
