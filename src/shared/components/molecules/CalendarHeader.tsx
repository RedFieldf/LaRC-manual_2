import { MONTH_LABELS } from "../../lib/date";
import { IconArrowLeft, IconArrowRight } from "../atoms/icons";

// 「< 2026年 7月 >」の月送りヘッダー
export function CalendarHeader({
  displayDate,
  onPrevMonth,
  onNextMonth,
}: {
  displayDate: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
}) {
  return (
    <div className="flex justify-between items-center p-4 bg-gray-50 border-b">
      <button
        onClick={onPrevMonth}
        aria-label="前の月"
        className="p-2 rounded-full hover:bg-gray-200 text-gray-600"
      >
        <IconArrowLeft />
      </button>
      <h2 className="text-xl font-bold text-gray-800">
        {displayDate.getFullYear()}年 {MONTH_LABELS[displayDate.getMonth()]}
      </h2>
      <button
        onClick={onNextMonth}
        aria-label="次の月"
        className="p-2 rounded-full hover:bg-gray-200 text-gray-600"
      >
        <IconArrowRight />
      </button>
    </div>
  );
}
