import type { SeedingRecord } from "../../types";
import { IconTrash } from "../atoms/icons";

// 播種データ1件分のカード
export function SeedingRecordCard({
  record,
  isMine,
  canDelete,
  onDelete,
}: {
  record: SeedingRecord;
  isMine: boolean;
  canDelete: boolean;
  onDelete: () => void;
}) {
  return (
    <div
      className={`bg-white p-4 rounded-xl shadow-sm border-l-4 ${isMine ? "border-blue-500" : "border-gray-300"} animate-fade-in relative`}
    >
      <div className="flex justify-between items-start mb-2">
        <div>
          <span
            className={`font-bold text-lg ${isMine ? "text-blue-700" : "text-gray-800"}`}
          >
            {record.name}
          </span>
          {isMine && (
            <span className="ml-2 text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">
              あなた
            </span>
          )}
        </div>
        {/* 削除ボタン：過去日でない場合のみ表示 */}
        {canDelete && (
          <button
            onClick={onDelete}
            className="text-gray-300 hover:text-red-500 p-1"
          >
            <IconTrash />
          </button>
        )}
      </div>
      <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
        <div>
          <span className="text-gray-400 text-xs block">密度 (個/ml)</span>
          <span className="font-medium">{record.density || "-"}</span>
        </div>
        <div></div>
        <div className="bg-teal-50 p-2 rounded">
          <span className="text-teal-600 text-xs block font-bold">
            心筋細胞
          </span>
          <span className="font-bold text-lg text-teal-800">
            {Number(record.cellVol).toLocaleString()} µl
          </span>
        </div>
        <div className="bg-orange-50 p-2 rounded">
          <span className="text-orange-600 text-xs block font-bold">
            コラーゲン
          </span>
          <span className="font-bold text-lg text-orange-800">
            {Number(record.collagenVol).toLocaleString()} µl
          </span>
        </div>
      </div>
      {record.note && (
        <div className="mt-3 pt-2 border-t border-gray-100 text-sm text-gray-600">
          <span className="font-bold text-xs text-gray-400 mr-1">備考:</span>
          {record.note}
        </div>
      )}
    </div>
  );
}
