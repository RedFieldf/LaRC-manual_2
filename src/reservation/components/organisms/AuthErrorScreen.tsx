import { IconInfo } from "../atoms/icons";

// APIキーのリファラ制限などで認証がブロックされた場合の案内画面
export function AuthErrorScreen({ error }: { error: { message?: string } }) {
  // URLブロックエラー
  const match =
    error.message &&
    error.message.match(/requests-from-referer-(.*?)-are-blocked/);
  let blockedUrl = match ? match[1] : window.location.href;
  if (blockedUrl.endsWith(".")) blockedUrl = blockedUrl.slice(0, -1);
  return (
    <div className="min-h-screen bg-slate-800 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md text-left">
        <h2 className="text-xl font-bold text-red-600 mb-4 flex items-center gap-2">
          <IconInfo /> 接続許可が必要です
        </h2>
        <div className="text-sm text-gray-700 mb-4">
          Google Cloud Console
          の「APIキーの制限」に以下のURLを追加してください。
        </div>
        <div className="bg-gray-100 p-3 rounded border border-gray-300 mb-4 font-mono text-xs break-all select-all font-bold text-blue-600">
          {blockedUrl}
        </div>
      </div>
    </div>
  );
}
