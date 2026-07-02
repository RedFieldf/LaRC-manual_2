import type { Reservation, TimeSlot } from "../../types";
import { IconLock, IconNote, IconTrash, IconUser } from "../atoms/icons";

// 1時間枠のカード。空き / 自分の予約 / 他人の予約 / 予約不可 の4状態を表現する
export function TimeSlotCard({
  slot,
  reservation,
  isMine,
  bookingAllowed,
  onClick,
}: {
  slot: TimeSlot;
  reservation?: Reservation;
  isMine: boolean;
  bookingAllowed: boolean;
  onClick: () => void;
}) {
  const isOccupied = !!reservation;
  return (
    <div
      onClick={onClick}
      className={`slot-card flex flex-col justify-center p-3 rounded-lg border-l-4 shadow-sm cursor-pointer select-none min-h-[72px] ${isOccupied ? (isMine ? "bg-blue-50 border-blue-500" : "bg-red-50 border-red-500") : !bookingAllowed ? "bg-gray-100 border-gray-300 opacity-60" : "bg-white border-gray-300 hover:bg-gray-50"}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="font-bold text-sm text-gray-700 w-24 shrink-0">
            {slot.label}
          </div>
          <div className="flex-1 min-w-0">
            {reservation ? (
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <IconUser />
                  <span
                    className={`font-bold truncate ${isMine ? "text-blue-700" : "text-red-700"}`}
                  >
                    {reservation.name}
                  </span>
                  {isMine && (
                    <span className="text-[10px] bg-blue-200 text-blue-800 px-1.5 py-0.5 rounded-full shrink-0">
                      あなた
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {reservation.resourceId === "laser-plus" && (
                    <>
                      <span
                        className={`text-[10px] px-1.5 rounded border ${reservation.purpose === "laser_only" ? "bg-orange-100 text-orange-700 border-orange-200" : "bg-teal-100 text-teal-700 border-teal-200"}`}
                      >
                        {reservation.purpose === "laser_only"
                          ? "レーザーのみ"
                          : "MEA計測"}
                      </span>
                      <span className="text-[10px] px-1.5 rounded border bg-gray-100 text-gray-600 border-gray-200">
                        {reservation.wavelength || "1480"}
                        nm
                      </span>
                    </>
                  )}
                  {reservation.note && (
                    <span
                      className="text-gray-400 flex items-center"
                      title={reservation.note}
                    >
                      <IconNote />
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <span className="text-gray-400 text-sm">
                {!bookingAllowed ? "予約不可" : "空き"}
              </span>
            )}
          </div>
        </div>
        <div className="shrink-0 ml-2">
          {isOccupied ? (
            isMine && (
              <button className="text-red-400 hover:text-red-600 p-2">
                <IconTrash />
              </button>
            )
          ) : !bookingAllowed ? (
            <IconLock className="text-gray-300" />
          ) : (
            <span className="text-2xl text-gray-300 font-light">+</span>
          )}
        </div>
      </div>
    </div>
  );
}
