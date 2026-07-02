import { CalendarHeader } from "@/shared/components/molecules/CalendarHeader";
import { WeekdayHeader } from "@/shared/components/molecules/WeekdayHeader";
import { addMonths, buildCalendarDays } from "@/shared/lib/calendar";
import type { SeedingRecord } from "../../types";
import { CalendarDayCell } from "../molecules/CalendarDayCell";

export function CalendarView({
  selectedDate,
  onChangeDate,
  onSelectDate,
  allReservations,
}: {
  selectedDate: Date;
  onChangeDate: (date: Date) => void;
  onSelectDate: (date: Date) => void;
  allReservations: SeedingRecord[];
}) {
  const days = buildCalendarDays(selectedDate);
  return (
    <div className="flex flex-col h-full bg-white">
      <CalendarHeader
        displayDate={selectedDate}
        onPrevMonth={() => onChangeDate(addMonths(selectedDate, -1))}
        onNextMonth={() => onChangeDate(addMonths(selectedDate, 1))}
      />
      <WeekdayHeader />
      <div className="grid grid-cols-7 flex-1 auto-rows-fr p-2 gap-1 bg-gray-100 overflow-y-auto">
        {days.map((date, i) =>
          date ? (
            <CalendarDayCell
              key={i}
              date={date}
              allReservations={allReservations}
              onSelect={onSelectDate}
            />
          ) : (
            <div key={i} className="bg-transparent"></div>
          ),
        )}
      </div>
    </div>
  );
}
