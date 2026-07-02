import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { ReservationPage } from "./ReservationPage";
import {
  createFirebaseMock,
  type FirebaseMockOptions,
} from "@/test/firebaseMock";

const setupFirebase = (options: FirebaseMockOptions = {}) => {
  window.firebaseModules = createFirebaseMock(options);
  window.__firebase_config = "{}";
  window.__app_id = "test-app";
};

const today = new Date();
const monthHeading = `${today.getFullYear()}年 ${today.getMonth() + 1}月`;
const dayNames = ["日", "月", "火", "水", "木", "金", "土"];
const dateDisplay = `${today.getMonth() + 1}/${today.getDate()} (${dayNames[today.getDay()]})`;
// アプリはカレンダーで選択した日付（ローカル0時）を toISOString() で文字列化する
const selectedTodayStr = new Date(
  today.getFullYear(),
  today.getMonth(),
  today.getDate(),
)
  .toISOString()
  .split("T")[0];

const renderCalendar = async () => {
  render(<ReservationPage />);
  await screen.findByText(monthHeading);
};

const goToSlots = async (dayButtonName: string | RegExp) => {
  await renderCalendar();
  fireEvent.click(screen.getByRole("button", { name: dayButtonName }));
};

describe("予約アプリの画面遷移", () => {
  beforeEach(() => {
    setupFirebase();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("起動するとローディングを経てカレンダー画面が表示される", async () => {
    render(<ReservationPage />);
    expect(screen.getByText("システム起動中...")).toBeInTheDocument();

    expect(await screen.findByText(monthHeading)).toBeInTheDocument();
    expect(screen.getByText("MEA予約システム")).toBeInTheDocument();
  });

  it("カレンダーで日付を選択するとタイムスロット画面に遷移する", async () => {
    await goToSlots(String(today.getDate()));

    expect(screen.getByText(dateDisplay)).toBeInTheDocument();
    expect(screen.getByText("8:00-8:30")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /カレンダー/ }),
    ).toBeInTheDocument();
  });

  it("タイムスロット画面からカレンダーボタンでカレンダー画面に戻る", async () => {
    await goToSlots(String(today.getDate()));

    fireEvent.click(screen.getByRole("button", { name: /カレンダー/ }));

    expect(screen.getByText(monthHeading)).toBeInTheDocument();
    expect(screen.queryByText("8:00-8:30")).not.toBeInTheDocument();
  });

  it("空きスロットを選択すると予約モーダルが開き、キャンセルで閉じる", async () => {
    await goToSlots(String(today.getDate()));

    fireEvent.click(screen.getByText("8:00-8:30"));
    expect(
      screen.getByRole("heading", { name: "予約: 8:00-8:30" }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "キャンセル" }));
    expect(
      screen.queryByRole("heading", { name: "予約: 8:00-8:30" }),
    ).not.toBeInTheDocument();
    // モーダルを閉じてもタイムスロット画面に留まる
    expect(screen.getByText(dateDisplay)).toBeInTheDocument();
  });

  it("予約済みスロットを選択すると予約詳細モーダルが開き、閉じるで戻る", async () => {
    setupFirebase({
      docs: [
        {
          id: "r1",
          data: {
            date: selectedTodayStr,
            resourceId: "laser-plus",
            time: "08:00",
            name: "佐藤",
            uid: "other-user",
            createdAt: new Date().toISOString(),
          },
        },
      ],
    });
    // 予約が1件あるため日付セルには「N件」バッジが付く（バッジ付きセルは今日だけ）
    await goToSlots(/1件/);

    fireEvent.click(screen.getByText("佐藤"));
    expect(
      screen.getByRole("heading", { name: /予約詳細/ }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "閉じる" }));
    expect(
      screen.queryByRole("heading", { name: /予約詳細/ }),
    ).not.toBeInTheDocument();
    expect(screen.getByText(dateDisplay)).toBeInTheDocument();
  });

  it("SDKを読み込めない場合は通信エラー画面に遷移する", async () => {
    vi.useFakeTimers();
    window.firebaseModules = undefined;

    render(<ReservationPage />);
    // 100ms間隔のリトライが50回を超えるとエラー確定
    await act(async () => {
      vi.advanceTimersByTime(5300);
    });

    expect(screen.getByText(/通信エラー/)).toBeInTheDocument();
  });

  it("認証に失敗すると接続許可の案内画面に遷移する", async () => {
    setupFirebase({ authError: true });

    render(<ReservationPage />);

    expect(
      await screen.findByText(/接続許可が必要です/),
    ).toBeInTheDocument();
  });

  it("データベースに接続できない場合はデータベース未作成画面に遷移する", async () => {
    setupFirebase({ snapshotError: true });

    render(<ReservationPage />);

    expect(
      await screen.findByText(/データベース未作成/),
    ).toBeInTheDocument();
  });
});
