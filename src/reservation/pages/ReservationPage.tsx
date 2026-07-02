import { useEffect, useMemo, useState } from "react";
import { AppHeader } from "@/shared/components/molecules/AppHeader";
import { formatMonthDayWithWeekday, toDateKey } from "@/shared/lib/date";
import { sha256 } from "@/shared/lib/crypto";
import { ADMIN_HASH, RESOURCES } from "../constants";
import { isBookingAllowed } from "../lib/booking";
import { useReservations } from "../hooks/useReservations";
import type { Reservation, TimeSlot, ViewMode } from "../types";
import { ResourceTabs } from "../components/molecules/ResourceTabs";
import { CalendarView } from "../components/organisms/CalendarView";
import { TimeSlotListView } from "../components/organisms/TimeSlotListView";
import { ReservationFormModal } from "../components/organisms/ReservationFormModal";
import { ReservationDetailModal } from "../components/organisms/ReservationDetailModal";
import { LoadingScreen } from "../components/organisms/LoadingScreen";
import { SdkErrorScreen } from "../components/organisms/SdkErrorScreen";
import { AuthErrorScreen } from "../components/organisms/AuthErrorScreen";
import { DbErrorScreen } from "../components/organisms/DbErrorScreen";

const NAME_STORAGE_KEY = "my_name";

export function ReservationPage() {
  const {
    user,
    status,
    authError,
    sdkError,
    dbError,
    allReservations,
    addReservation,
    deleteReservation,
  } = useReservations();

  const [viewMode, setViewMode] = useState<ViewMode>("calendar");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedResource, setSelectedResource] = useState(RESOURCES[0].id);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Reservation | null>(null);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [targetSlot, setTargetSlot] = useState<TimeSlot | null>(null);
  const [inputName, setInputName] = useState("");
  const [inputNote, setInputNote] = useState("");
  const [inputPurpose, setInputPurpose] = useState("mea");
  const [inputWavelength, setInputWavelength] = useState("1480");

  // 認証完了後、前回入力した名前を復元する
  useEffect(() => {
    if (!user) return;
    const savedName = localStorage.getItem(NAME_STORAGE_KEY);
    if (savedName) setInputName(savedName);
  }, [user]);

  const currentReservations = useMemo(() => {
    const dateStr = toDateKey(selectedDate);
    return allReservations.filter(
      (r) => r.date === dateStr && r.resourceId === selectedResource,
    );
  }, [allReservations, selectedDate, selectedResource]);

  const resourceReservations = useMemo(() => {
    return allReservations.filter((r) => r.resourceId === selectedResource);
  }, [allReservations, selectedResource]);

  const dateDisplay = useMemo(
    () => formatMonthDayWithWeekday(selectedDate),
    [selectedDate],
  );

  const bookingStatus = isBookingAllowed(selectedDate);
  const isMyReservation = !!(
    deleteTarget &&
    user &&
    deleteTarget.uid === user.uid
  );

  const handleSlotClick = (slot: TimeSlot) => {
    const status = isBookingAllowed(selectedDate);
    const existing = currentReservations.find((r) => r.time === slot.id);
    if (existing) {
      setDeleteTarget(existing);
      setDeletePassword("");
      setDeleteError("");
      setTargetSlot(slot);
      setIsDeleteModalOpen(true);
    } else {
      if (!status.allowed) {
        alert(status.reason);
        return;
      }
      setTargetSlot(slot);
      setInputNote("");
      setInputPurpose("mea");
      setInputWavelength("1480");
      setIsModalOpen(true);
    }
  };

  const submitReservation = async () => {
    if (!inputName.trim()) {
      alert("名前（苗字）を入力してください");
      return;
    }
    if (!targetSlot || !user) return;
    localStorage.setItem(NAME_STORAGE_KEY, inputName);
    const saveData: Record<string, string> = {
      date: toDateKey(selectedDate),
      resourceId: selectedResource,
      time: targetSlot.id,
      name: inputName,
      note: inputNote,
      uid: user.uid,
      createdAt: new Date().toISOString(),
      ...(selectedResource === "laser-plus"
        ? { purpose: inputPurpose, wavelength: inputWavelength }
        : {}),
    };
    const succeeded = await addReservation(saveData);
    if (succeeded) {
      setIsModalOpen(false);
    } else {
      alert("予約に失敗しました。");
    }
  };

  const executeDelete = async () => {
    if (!deleteTarget || !user) return;
    if (deleteTarget.uid !== user.uid) {
      const hash = await sha256(deletePassword);
      if (hash !== ADMIN_HASH) {
        setDeleteError("パスワードが違います");
        return;
      }
    }
    const succeeded = await deleteReservation(deleteTarget.id);
    if (succeeded) {
      setIsDeleteModalOpen(false);
    } else {
      alert("削除に失敗しました。");
    }
  };

  // ★★★ エラー・ローディング画面 ★★★
  if (sdkError) return <SdkErrorScreen />;
  if (authError) return <AuthErrorScreen error={authError} />;
  if (dbError) return <DbErrorScreen />;
  if (status !== "ready") return <LoadingScreen status={status} />;

  // メイン画面
  return (
    <div className="max-w-md mx-auto min-h-screen bg-white shadow-lg overflow-hidden flex flex-col relative">
      <AppHeader title="MEA予約システム" />
      <ResourceTabs
        resources={RESOURCES}
        selectedId={selectedResource}
        onSelect={setSelectedResource}
      />
      <div className="flex-1 overflow-hidden relative">
        {viewMode === "calendar" && (
          <div className="h-full animate-fade-in">
            <CalendarView
              selectedDate={selectedDate}
              onChangeDate={setSelectedDate}
              onSelectDate={(date) => {
                setSelectedDate(date);
                setViewMode("slots");
              }}
              reservations={resourceReservations}
            />
          </div>
        )}
        {viewMode === "slots" && (
          <TimeSlotListView
            dateDisplay={dateDisplay}
            bookingStatus={bookingStatus}
            reservations={currentReservations}
            user={user}
            onBackToCalendar={() => setViewMode("calendar")}
            onSlotClick={handleSlotClick}
          />
        )}
      </div>
      {isModalOpen && (
        <ReservationFormModal
          slotLabel={targetSlot?.label ?? ""}
          dateDisplay={dateDisplay}
          resourceName={RESOURCES.find((r) => r.id === selectedResource)?.name}
          showLaserOptions={selectedResource === "laser-plus"}
          name={inputName}
          onNameChange={setInputName}
          purpose={inputPurpose}
          onPurposeChange={setInputPurpose}
          wavelength={inputWavelength}
          onWavelengthChange={setInputWavelength}
          note={inputNote}
          onNoteChange={setInputNote}
          onCancel={() => setIsModalOpen(false)}
          onSubmit={submitReservation}
        />
      )}
      {isDeleteModalOpen && deleteTarget && (
        <ReservationDetailModal
          reservation={deleteTarget}
          slotLabel={targetSlot?.label}
          dateDisplay={dateDisplay}
          isMyReservation={isMyReservation}
          password={deletePassword}
          passwordError={deleteError}
          onPasswordChange={(value) => {
            setDeletePassword(value);
            setDeleteError("");
          }}
          onClose={() => setIsDeleteModalOpen(false)}
          onDelete={executeDelete}
        />
      )}
    </div>
  );
}
