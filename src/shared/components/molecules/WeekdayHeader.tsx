// カレンダーの曜日見出し行（日曜=赤、土曜=青）
export function WeekdayHeader() {
  return (
    <div className="grid grid-cols-7 text-center py-2 border-b text-xs font-bold text-gray-500 bg-gray-50">
      <span className="text-red-500">日</span>
      <span>月</span>
      <span>火</span>
      <span>水</span>
      <span>木</span>
      <span>金</span>
      <span className="text-blue-500">土</span>
    </div>
  );
}
