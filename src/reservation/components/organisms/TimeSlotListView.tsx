import { DateNavigationHeader } from "@/shared/components/molecules/DateNavigationHeader";
import type { AuthUser } from "@/shared/types";
import { TIME_SLOTS } from "../../constants";
import type { BookingStatus, Reservation, TimeSlot } from "../../types";
import { IconLock } from "../atoms/icons";
import { TimeSlotCard } from "../molecules/TimeSlotCard";

// 選択日のタイムスロット一覧画面
export function TimeSlotListView({
  dateDisplay,
  bookingStatus,
  reservations,
  user,
  onBackToCalendar,
  onSlotClick,
}: {
  dateDisplay: string;
  bookingStatus: BookingStatus;
  reservations: Reservation[];
  user: AuthUser | null;
  onBackToCalendar: () => void;
  onSlotClick: (slot: TimeSlot) => void;
}) {
  return (
    <div className="h-full flex flex-col animate-fade-in bg-f3f4f6">
      <DateNavigationHeader
        dateDisplay={dateDisplay}
        onBackToCalendar={onBackToCalendar}
        className="shrink-0"
      />
      {!bookingStatus.allowed && (
        <div className="bg-red-100 text-red-700 p-2 text-center text-sm font-bold border-b border-red-200">
          <IconLock className="inline mb-1 mr-1" /> {bookingStatus.reason}
        </div>
      )}
      <div className="flex-1 p-2 overflow-y-auto">
        <div className="space-y-2 pb-20">
          {TIME_SLOTS.map((slot) => {
            const reservation = reservations.find((r) => r.time === slot.id);
            return (
              <TimeSlotCard
                key={slot.id}
                slot={slot}
                reservation={reservation}
                isMine={!!(reservation && user && reservation.uid === user.uid)}
                bookingAllowed={bookingStatus.allowed}
                onClick={() => onSlotClick(slot)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
