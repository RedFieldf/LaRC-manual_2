import type { Resource } from "../../types";

// 「レーザー有/無 MEA」の切り替えタブ。
// 色クラスは Tailwind に静的検出させるため文字列テンプレートを従来どおり維持する。
export function ResourceTabs({
  resources,
  selectedId,
  onSelect,
}: {
  resources: Resource[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="flex border-b shrink-0 bg-white z-20">
      {resources.map((res) => (
        <button
          key={res.id}
          onClick={() => onSelect(res.id)}
          className={`flex-1 py-4 text-center font-bold text-sm transition-colors ${selectedId === res.id ? `bg-${res.color}-50 text-${res.color}-600 border-b-4 border-${res.color}-500` : "text-gray-500 hover:bg-gray-50"}`}
        >
          {res.name}
        </button>
      ))}
    </div>
  );
}
