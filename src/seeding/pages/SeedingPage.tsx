import { useEffect, useMemo, useState } from "react";
import { AppHeader } from "@/shared/components/molecules/AppHeader";
import { formatMonthDayWithWeekday, toDateKey } from "@/shared/lib/date";
import { sha256 } from "@/shared/lib/crypto";
import { ADMIN_HASH } from "../constants";
import { useSeedingRecords } from "../hooks/useSeedingRecords";
import { isPastDate as isPastDateOf } from "../lib/date";
import { calculateDayTotals } from "../lib/totals";
import type { SeedingRecord, ViewMode } from "../types";
import { IconPlus } from "../components/atoms/icons";
import { CalendarView } from "../components/organisms/CalendarView";
import { SeedingListView } from "../components/organisms/SeedingListView";
import { SeedingFormModal } from "../components/organisms/SeedingFormModal";
import { AdminDeleteModal } from "../components/organisms/AdminDeleteModal";

const NAME_STORAGE_KEY = "my_name_seeding";

export function SeedingPage() {
  const { user, records, loading, addRecord, deleteRecord } =
    useSeedingRecords();

  const [viewMode, setViewMode] = useState<ViewMode>("calendar");
  const [selectedDate, setSelectedDate] = useState(new Date());

  // モーダル関連
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<SeedingRecord | null>(null);
  const [deletePassword, setDeletePassword] = useState("");

  // 入力フォーム
  const [inputName, setInputName] = useState("");
  const [inputDensity, setInputDensity] = useState("");
  const [inputCellVol, setInputCellVol] = useState("");
  const [inputCollagenVol, setInputCollagenVol] = useState("");
  const [inputNote, setInputNote] = useState("");

  // 認証完了後、前回入力した名前を復元する
  useEffect(() => {
    if (!user) return;
    const savedName = localStorage.getItem(NAME_STORAGE_KEY);
    if (savedName) setInputName(savedName);
  }, [user]);

  const isPastDate = useMemo(() => isPastDateOf(selectedDate), [selectedDate]);

  // 選択された日付のデータ
  const dayReservations = useMemo(() => {
    const dateStr = toDateKey(selectedDate);
    return records.filter((r) => r.date === dateStr);
  }, [records, selectedDate]);

  const dayTotals = useMemo(
    () => calculateDayTotals(dayReservations),
    [dayReservations],
  );

  const dateDisplay = useMemo(
    () => formatMonthDayWithWeekday(selectedDate),
    [selectedDate],
  );

  // 登録処理
  const handleSubmit = async () => {
    if (!inputName.trim()) return alert("名前を入力してください");
    if (!user) return;
    localStorage.setItem(NAME_STORAGE_KEY, inputName);
    const succeeded = await addRecord({
      date: toDateKey(selectedDate),
      name: inputName,
      density: inputDensity,
      cellVol: Number(inputCellVol),
      collagenVol: Number(inputCollagenVol),
      note: inputNote,
      uid: user.uid,
      createdAt: new Date().toISOString(),
    });
    if (!succeeded) {
      alert("保存に失敗しました");
      return;
    }
    setIsAddModalOpen(false);
    setInputDensity("");
    setInputCellVol("");
    setInputCollagenVol("");
    setInputNote("");
  };

  // 削除処理
  const executeDelete = async (docId: string) => {
    const succeeded = await deleteRecord(docId);
    if (!succeeded) {
      alert("削除に失敗しました");
      return;
    }
    setIsDeleteModalOpen(false);
    setDeleteTarget(null);
  };

  const handleDeleteClick = (item: SeedingRecord) => {
    if (!user) return;
    setDeleteTarget(item);
    setDeletePassword("");
    if (item.uid === user.uid) {
      if (confirm("このデータを削除しますか？")) executeDelete(item.id);
    } else {
      setIsDeleteModalOpen(true);
    }
  };

  const handleAdminDelete = async () => {
    if (!deleteTarget) return;
    const hash = await sha256(deletePassword);
    if (hash === ADMIN_HASH) executeDelete(deleteTarget.id);
    else alert("パスワードが違います");
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white shadow-lg overflow-hidden flex flex-col relative">
      <AppHeader title="播種量予約システム" />

      {/* メインコンテンツ */}
      <div className="flex-1 overflow-hidden relative">
        {viewMode === "calendar" && (
          <div className="h-full animate-fade-in">
            <CalendarView
              selectedDate={selectedDate}
              onChangeDate={setSelectedDate}
              onSelectDate={(date) => {
                setSelectedDate(date);
                setViewMode("list");
              }}
              allReservations={records}
            />
          </div>
        )}
        {viewMode === "list" && (
          <SeedingListView
            dateDisplay={dateDisplay}
            records={dayReservations}
            totals={dayTotals}
            loading={loading}
            isPastDate={isPastDate}
            user={user}
            onBackToCalendar={() => setViewMode("calendar")}
            onDeleteRecord={handleDeleteClick}
          />
        )}
      </div>

      {/* 追加ボタン (リストモード時かつ過去日でない場合のみ表示) */}
      {viewMode === "list" && !isPastDate && (
        <button
          onClick={() => setIsAddModalOpen(true)}
          aria-label="播種データを追加"
          className="fixed bottom-6 right-6 w-14 h-14 bg-teal-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-teal-700 transition active:scale-95 z-30"
        >
          <IconPlus />
        </button>
      )}

      {isAddModalOpen && (
        <SeedingFormModal
          dateDisplay={dateDisplay}
          name={inputName}
          onNameChange={setInputName}
          density={inputDensity}
          onDensityChange={setInputDensity}
          cellVol={inputCellVol}
          onCellVolChange={setInputCellVol}
          collagenVol={inputCollagenVol}
          onCollagenVolChange={setInputCollagenVol}
          note={inputNote}
          onNoteChange={setInputNote}
          onCancel={() => setIsAddModalOpen(false)}
          onSubmit={handleSubmit}
        />
      )}

      {isDeleteModalOpen && (
        <AdminDeleteModal
          password={deletePassword}
          onPasswordChange={setDeletePassword}
          onCancel={() => setIsDeleteModalOpen(false)}
          onDelete={handleAdminDelete}
        />
      )}
    </div>
  );
}
