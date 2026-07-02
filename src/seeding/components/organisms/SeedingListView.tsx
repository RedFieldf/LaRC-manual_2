import { DateNavigationHeader } from "@/shared/components/molecules/DateNavigationHeader";
import type { AuthUser } from "@/shared/types";
import type { DayTotals } from "../../lib/totals";
import type { SeedingRecord } from "../../types";
import { DayTotalsPanel } from "../molecules/DayTotalsPanel";
import { SeedingRecordCard } from "../molecules/SeedingRecordCard";

// 選択日の播種データ一覧画面（合計パネル + カードリスト）
export function SeedingListView({
  dateDisplay,
  records,
  totals,
  loading,
  isPastDate,
  user,
  onBackToCalendar,
  onDeleteRecord,
}: {
  dateDisplay: string;
  records: SeedingRecord[];
  totals: DayTotals;
  loading: boolean;
  isPastDate: boolean;
  user: AuthUser | null;
  onBackToCalendar: () => void;
  onDeleteRecord: (record: SeedingRecord) => void;
}) {
  return (
    <div className="h-full flex flex-col animate-fade-in bg-f3f4f6">
      {/* 日付ナビゲーション */}
      <DateNavigationHeader
        dateDisplay={dateDisplay}
        onBackToCalendar={onBackToCalendar}
      />

      {/* 合計表示パネル */}
      <DayTotalsPanel totals={totals} />

      {/* リスト表示エリア */}
      <div className="flex-1 p-3 overflow-y-auto bg-gray-50 pb-24">
        {isPastDate && (
          <div className="mb-4 text-center text-gray-500 bg-gray-200 p-2 rounded text-sm font-bold">
            過去の日付のため編集できません
          </div>
        )}
        {loading ? (
          <div className="text-center py-10 text-gray-400">読み込み中...</div>
        ) : (
          <div className="space-y-3">
            {records.length === 0 && (
              <div className="text-center py-10 text-gray-400">
                <p>まだ登録はありません</p>
                {!isPastDate && (
                  <p className="text-sm">右下のボタンから追加してください</p>
                )}
              </div>
            )}
            {records.map((record) => (
              <SeedingRecordCard
                key={record.id}
                record={record}
                isMine={!!(user && record.uid === user.uid)}
                canDelete={!isPastDate}
                onDelete={() => onDeleteRecord(record)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
