import { IconCalendar } from "../atoms/icons";

// 詳細画面上部の「カレンダーへ戻る + 選択日表示」ナビゲーション
export function DateNavigationHeader({
  dateDisplay,
  onBackToCalendar,
  className,
}: {
  dateDisplay: string;
  onBackToCalendar: () => void;
  className?: string;
}) {
  return (
    <div
      className={`flex justify-between items-center p-3 bg-gray-50 border-b sticky top-0 z-10${className ? ` ${className}` : ""}`}
    >
      <button
        onClick={onBackToCalendar}
        className="flex items-center gap-1 px-3 py-1.5 rounded bg-white shadow text-sm font-bold text-gray-600 hover:bg-gray-100"
      >
        <IconCalendar /> カレンダー
      </button>
      <div className="font-bold text-lg text-gray-700">{dateDisplay}</div>
      <div className="w-20"></div>
    </div>
  );
}
