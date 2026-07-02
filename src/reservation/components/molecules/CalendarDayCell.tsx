import { toDateKey } from "@/shared/lib/date";
import type { Reservation } from "../../types";
import { isBookingAllowed } from "../../lib/booking";
import { IconLock } from "../atoms/icons";

// カレンダーの日付セル。予約件数バッジと予約不可ロックを表示する
export function CalendarDayCell({
  date,
  reservations,
  onSelect,
}: {
  date: Date;
  reservations: Reservation[];
  onSelect: (date: Date) => void;
}) {
  const dateStr = toDateKey(date);
  const count = reservations.filter((r) => r.date === dateStr).length;
  const isToday = new Date().toDateString() === date.toDateString();
  const { allowed } = isBookingAllowed(date);
  return (
    <button
      onClick={() => onSelect(date)}
      className={`relative flex flex-col items-center justify-start pt-2 rounded-lg transition border shadow-sm h-20 sm:h-24 ${isToday ? "bg-blue-50 border-blue-400 ring-2 ring-blue-200" : "bg-white border-gray-200 hover:bg-gray-50"}`}
    >
      <span
        className={`text-sm font-bold ${date.getDay() === 0 ? "text-red-500" : date.getDay() === 6 ? "text-blue-500" : "text-gray-700"}`}
      >
        {date.getDate()}
      </span>
      {count > 0 && (
        <span className="mt-1 px-2 py-0.5 bg-teal-100 text-teal-700 text-[10px] font-bold rounded-full">
          {count}件
        </span>
      )}
      {!allowed && (
        <span className="absolute bottom-1 right-1 text-gray-300">
          <IconLock />
        </span>
      )}
    </button>
  );
}
