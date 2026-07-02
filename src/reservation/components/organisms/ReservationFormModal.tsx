import { IconLaser } from "../atoms/icons";

// 新規予約の入力モーダル。入力状態は親（ページ）が保持する
export function ReservationFormModal({
  slotLabel,
  dateDisplay,
  resourceName,
  showLaserOptions,
  name,
  onNameChange,
  purpose,
  onPurposeChange,
  wavelength,
  onWavelengthChange,
  note,
  onNoteChange,
  onCancel,
  onSubmit,
}: {
  slotLabel: string;
  dateDisplay: string;
  resourceName?: string;
  showLaserOptions: boolean;
  name: string;
  onNameChange: (value: string) => void;
  purpose: string;
  onPurposeChange: (value: string) => void;
  wavelength: string;
  onWavelengthChange: (value: string) => void;
  note: string;
  onNoteChange: (value: string) => void;
  onCancel: () => void;
  onSubmit: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white w-full max-w-sm rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <h3 className="text-xl font-bold mb-1 text-gray-800">
          予約: {slotLabel}
        </h3>
        <p className="text-sm text-gray-500 mb-4 pb-2 border-b">
          {dateDisplay} - {resourceName}
        </p>
        <div className="mb-4">
          <label className="block text-sm font-bold text-gray-700 mb-1">
            お名前 (苗字)
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="例: 佐藤"
            className="w-full p-3 border rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-50"
            autoFocus
          />
        </div>
        {showLaserOptions && (
          <div className="mb-4 p-3 bg-teal-50 rounded-lg border border-teal-100">
            <label className="block text-sm font-bold text-teal-800 mb-2 flex items-center gap-1">
              <IconLaser /> 詳細設定
            </label>
            <div className="mb-3">
              <p className="text-xs font-bold text-gray-600 mb-1">使用目的</p>
              <div className="flex gap-2">
                <label
                  className={`flex-1 py-2 px-1 text-center text-xs rounded border cursor-pointer ${purpose === "mea" ? "bg-teal-600 text-white border-teal-600" : "bg-white text-gray-600 border-gray-300"}`}
                >
                  <input
                    type="radio"
                    name="purpose"
                    value="mea"
                    checked={purpose === "mea"}
                    onChange={(e) => onPurposeChange(e.target.value)}
                    className="hidden"
                  />{" "}
                  MEA計測
                </label>
                <label
                  className={`flex-1 py-2 px-1 text-center text-xs rounded border cursor-pointer ${purpose === "laser_only" ? "bg-teal-600 text-white border-teal-600" : "bg-white text-gray-600 border-gray-300"}`}
                >
                  <input
                    type="radio"
                    name="purpose"
                    value="laser_only"
                    checked={purpose === "laser_only"}
                    onChange={(e) => onPurposeChange(e.target.value)}
                    className="hidden"
                  />{" "}
                  レーザーのみ
                </label>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-600 mb-1">波長</p>
              <div className="flex gap-2">
                <label
                  className={`flex-1 py-2 px-1 text-center text-xs rounded border cursor-pointer ${wavelength === "1480" ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-gray-600 border-gray-300"}`}
                >
                  <input
                    type="radio"
                    name="wavelength"
                    value="1480"
                    checked={wavelength === "1480"}
                    onChange={(e) => onWavelengthChange(e.target.value)}
                    className="hidden"
                  />{" "}
                  1,480 nm
                </label>
                <label
                  className={`flex-1 py-2 px-1 text-center text-xs rounded border cursor-pointer ${wavelength === "1465" ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-gray-600 border-gray-300"}`}
                >
                  <input
                    type="radio"
                    name="wavelength"
                    value="1465"
                    checked={wavelength === "1465"}
                    onChange={(e) => onWavelengthChange(e.target.value)}
                    className="hidden"
                  />{" "}
                  1465 nm
                </label>
              </div>
            </div>
          </div>
        )}
        <div className="mb-6">
          <label className="block text-sm font-bold text-gray-700 mb-1">
            備考 (任意)
          </label>
          <textarea
            value={note}
            onChange={(e) => onNoteChange(e.target.value)}
            placeholder="自由記述欄"
            className="w-full p-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-50 h-20 resize-none"
          />
        </div>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3 bg-gray-200 text-gray-700 font-bold rounded-lg hover:bg-gray-300"
          >
            キャンセル
          </button>
          <button
            onClick={onSubmit}
            className="flex-1 py-3 bg-teal-600 text-white font-bold rounded-lg hover:bg-teal-700 shadow-md"
          >
            予約する
          </button>
        </div>
      </div>
    </div>
  );
}
