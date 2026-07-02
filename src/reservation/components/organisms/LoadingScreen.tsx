import type { AppStatus } from "../../types";

// 準備中画面
export function LoadingScreen({ status }: { status: AppStatus }) {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center">
      <div className="animate-spin h-10 w-10 border-4 border-teal-500 border-t-transparent rounded-full mb-4"></div>
      <p className="text-gray-500 font-bold">
        {status === "initializing" && "システム起動中..."}
        {status === "authenticating" && "認証中..."}
        {status === "loading_data" && "予約データ取得中..."}
      </p>
    </div>
  );
}
