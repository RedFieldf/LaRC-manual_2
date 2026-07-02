import { IconWifiOff } from "../atoms/icons";

// Firestore に接続できない（未作成・権限エラー等）場合の案内画面
export function DbErrorScreen() {
  return (
    <div className="min-h-screen bg-slate-800 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md text-left">
        <h2 className="text-xl font-bold text-red-600 mb-4 flex items-center gap-2">
          <IconWifiOff /> データベース未作成
        </h2>
        <p className="text-gray-700 text-sm mb-2">
          Firestoreデータベースが見つかりません。
        </p>
        <p className="text-gray-600 text-xs">
          Firebaseコンソールで「Firestore
          Database」を開き、「データベースの作成」を行ってください。
        </p>
      </div>
    </div>
  );
}
