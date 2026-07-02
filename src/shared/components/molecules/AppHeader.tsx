import { IconBack } from "../atoms/icons";

// トップページ（index.html）へ戻るリンク付きの共通ヘッダー
export function AppHeader({ title }: { title: string }) {
  return (
    <div className="bg-slate-800 text-white p-4 flex items-center shadow-md shrink-0 z-20">
      <a
        href="index.html"
        className="mr-3 p-2 hover:bg-slate-700 rounded-full transition"
      >
        <IconBack />
      </a>
      <h1 className="font-bold text-lg">{title}</h1>
    </div>
  );
}
