// Firebase SDK を読み込めなかった場合のエラー画面
export function SdkErrorScreen() {
  return (
    <div className="min-h-screen bg-slate-800 flex items-center justify-center p-4 text-white">
      通信エラー: プログラムを読み込めませんでした。再読み込みしてください。
    </div>
  );
}
