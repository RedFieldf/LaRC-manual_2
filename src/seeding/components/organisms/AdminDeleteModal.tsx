// 他人のデータを管理者パスワードで削除するための確認モーダル
export function AdminDeleteModal({
  password,
  onPasswordChange,
  onCancel,
  onDelete,
}: {
  password: string;
  onPasswordChange: (value: string) => void;
  onCancel: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white w-full max-w-xs rounded-2xl p-6 shadow-2xl text-center">
        <h3 className="text-lg font-bold text-red-600 mb-2">管理者削除</h3>
        <p className="text-sm text-gray-600 mb-4">
          他人のデータを削除するには
          <br />
          管理者パスワードが必要です。
        </p>
        <input
          type="password"
          value={password}
          onChange={(e) => onPasswordChange(e.target.value)}
          className="w-full p-2 border rounded mb-4"
          placeholder="Password"
        />
        <div className="flex gap-2">
          <button
            onClick={onCancel}
            className="flex-1 py-2 bg-gray-200 rounded text-sm font-bold"
          >
            キャンセル
          </button>
          <button
            onClick={onDelete}
            className="flex-1 py-2 bg-red-600 text-white rounded text-sm font-bold"
          >
            削除
          </button>
        </div>
      </div>
    </div>
  );
}
