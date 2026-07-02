// 播種データの登録モーダル。入力状態は親（ページ）が保持する
export function SeedingFormModal({
  dateDisplay,
  name,
  onNameChange,
  density,
  onDensityChange,
  cellVol,
  onCellVolChange,
  collagenVol,
  onCollagenVolChange,
  note,
  onNoteChange,
  onCancel,
  onSubmit,
}: {
  dateDisplay: string;
  name: string;
  onNameChange: (value: string) => void;
  density: string;
  onDensityChange: (value: string) => void;
  cellVol: string;
  onCellVolChange: (value: string) => void;
  collagenVol: string;
  onCollagenVolChange: (value: string) => void;
  note: string;
  onNoteChange: (value: string) => void;
  onCancel: () => void;
  onSubmit: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white w-full max-w-sm rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <h3 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2">
          播種データ登録
        </h3>
        <p className="text-sm text-gray-500 mb-4">{dateDisplay}</p>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">
              名前 (苗字)
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              className="w-full p-2 border rounded bg-gray-50"
              placeholder="例: 佐藤"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">
              密度 (個/ml)
            </label>
            <input
              type="text"
              value={density}
              onChange={(e) => onDensityChange(e.target.value)}
              className="w-full p-2 border rounded bg-gray-50"
              placeholder="例: 1.0e7"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-teal-700 mb-1">
                心筋細胞 (µl)
              </label>
              <input
                type="number"
                value={cellVol}
                onChange={(e) => onCellVolChange(e.target.value)}
                className="w-full p-2 border border-teal-200 rounded bg-teal-50 font-bold text-right"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-orange-700 mb-1">
                コラーゲン (µl)
              </label>
              <input
                type="number"
                value={collagenVol}
                onChange={(e) => onCollagenVolChange(e.target.value)}
                className="w-full p-2 border border-orange-200 rounded bg-orange-50 font-bold text-right"
                placeholder="0"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">
              備考
            </label>
            <textarea
              value={note}
              onChange={(e) => onNoteChange(e.target.value)}
              className="w-full p-2 border rounded bg-gray-50 h-16 resize-none"
              placeholder="自由記述"
            ></textarea>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button
            onClick={onCancel}
            className="flex-1 py-3 bg-gray-200 text-gray-700 font-bold rounded-lg"
          >
            キャンセル
          </button>
          <button
            onClick={onSubmit}
            className="flex-1 py-3 bg-teal-600 text-white font-bold rounded-lg shadow"
          >
            登録する
          </button>
        </div>
      </div>
    </div>
  );
}
