import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { SeedingPage } from "./SeedingPage";
import {
  createFirebaseMock,
  type FirebaseMockOptions,
} from "@/test/firebaseMock";

const setupFirebase = (options: FirebaseMockOptions = {}) => {
  window.firebaseModules = createFirebaseMock(options);
  window.auth = {};
  window.db = {};
  window.appId = "test-app";
};

const today = new Date();
const monthHeading = `${today.getFullYear()}年 ${today.getMonth() + 1}月`;
const dayNames = ["日", "月", "火", "水", "木", "金", "土"];
const dateDisplay = `${today.getMonth() + 1}/${today.getDate()} (${dayNames[today.getDay()]})`;

const goToList = async (dayButtonName: string | RegExp) => {
  render(<SeedingPage />);
  fireEvent.click(screen.getByRole("button", { name: dayButtonName }));
  await screen.findByText("心筋細胞 (密度別合計)");
};

// 「今日が1日」の場合のみ前月に移動してから1日を選ぶことで、常に過去日を選択する
const goToPastDateList = async () => {
  render(<SeedingPage />);
  if (today.getDate() === 1) {
    fireEvent.click(screen.getByRole("button", { name: "前の月" }));
  }
  fireEvent.click(screen.getByRole("button", { name: "1" }));
  await screen.findByText("心筋細胞 (密度別合計)");
};

describe("播種アプリの画面遷移", () => {
  beforeEach(() => {
    setupFirebase();
  });

  it("起動するとカレンダー画面が表示される", () => {
    render(<SeedingPage />);

    expect(screen.getByText("播種量予約システム")).toBeInTheDocument();
    expect(screen.getByText(monthHeading)).toBeInTheDocument();
  });

  it("カレンダーで日付を選択するとリスト画面に遷移する", async () => {
    await goToList(String(today.getDate()));

    expect(screen.getByText(dateDisplay)).toBeInTheDocument();
    expect(await screen.findByText("まだ登録はありません")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "播種データを追加" }),
    ).toBeInTheDocument();
  });

  it("リスト画面からカレンダーボタンでカレンダー画面に戻る", async () => {
    await goToList(String(today.getDate()));

    fireEvent.click(screen.getByRole("button", { name: /カレンダー/ }));

    expect(screen.getByText(monthHeading)).toBeInTheDocument();
    expect(
      screen.queryByText("心筋細胞 (密度別合計)"),
    ).not.toBeInTheDocument();
  });

  it("追加ボタンで登録モーダルが開き、キャンセルで閉じる", async () => {
    await goToList(String(today.getDate()));

    fireEvent.click(screen.getByRole("button", { name: "播種データを追加" }));
    expect(
      screen.getByRole("heading", { name: "播種データ登録" }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "キャンセル" }));
    expect(
      screen.queryByRole("heading", { name: "播種データ登録" }),
    ).not.toBeInTheDocument();
    // モーダルを閉じてもリスト画面に留まる
    expect(screen.getByText(dateDisplay)).toBeInTheDocument();
  });

  it("過去の日付を選択すると編集不可のリスト画面になり追加ボタンが表示されない", async () => {
    await goToPastDateList();

    expect(
      screen.getByText("過去の日付のため編集できません"),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "播種データを追加" }),
    ).not.toBeInTheDocument();
  });
});
