import type { Reservation } from "../../types";
import { IconInfo } from "../atoms/icons";

// 既存予約の詳細表示 + 削除（本人 or 管理者パスワード）モーダル
export function ReservationDetailModal({
  reservation,
  slotLabel,
  dateDisplay,
  isMyReservation,
  password,
  passwordError,
  onPasswordChange,
  onClose,
  onDelete,
}: {
  reservation: Reservation;
  slotLabel?: string;
  dateDisplay: string;
  isMyReservation: boolean;
  password: string;
  passwordError: string;
  onPasswordChange: (value: string) => void;
  onClose: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white w-full max-w-sm rounded-2xl p-6 shadow-2xl">
        <h3 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2 flex items-center gap-2">
          <IconInfo /> 予約詳細
        </h3>
        <div className="space-y-3 mb-6 text-sm">
          <p>
            <span className="font-bold text-gray-500">日時:</span> {dateDisplay}{" "}
            {slotLabel}
          </p>
          <p>
            <span className="font-bold text-gray-500">予約者:</span>{" "}
            <span className="text-lg font-bold">{reservation.name}</span>
          </p>
          {reservation.resourceId === "laser-plus" && (
            <>
              <p>
                <span className="font-bold text-gray-500">目的:</span>{" "}
                {reservation.purpose === "laser_only"
                  ? "レーザー照射のみ"
                  : "MEA計測"}
              </p>
              <p>
                <span className="font-bold text-gray-500">波長:</span>{" "}
                {reservation.wavelength || "1480"} nm
              </p>
            </>
          )}
          {reservation.note && (
            <div className="bg-gray-50 p-2 rounded border">
              <span className="font-bold text-gray-500 block text-xs mb-1">
                備考:
              </span>
              {reservation.note}
            </div>
          )}
        </div>
        <div className="bg-red-50 p-4 rounded-lg border border-red-100">
          {isMyReservation ? (
            <p className="text-red-700 font-bold text-center mb-4">
              この予約を取り消しますか？
            </p>
          ) : (
            <div className="mb-4">
              <p className="text-red-700 font-bold text-xs mb-2">
                管理者として削除する場合のみパスワードを入力
              </p>
              <input
                type="password"
                value={password}
                onChange={(e) => onPasswordChange(e.target.value)}
                placeholder="管理者パスワード"
                className="w-full p-2 border border-red-200 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              {passwordError && (
                <p className="text-red-600 text-xs mt-1 font-bold">
                  {passwordError}
                </p>
              )}
            </div>
          )}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-2 bg-white border border-gray-300 text-gray-700 font-bold rounded hover:bg-gray-50"
            >
              閉じる
            </button>
            <button
              onClick={onDelete}
              className="flex-1 py-2 bg-red-600 text-white font-bold rounded hover:bg-red-700 shadow-sm"
            >
              削除する
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
