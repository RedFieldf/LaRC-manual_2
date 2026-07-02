import { vi } from "vitest";
import type { AuthUser } from "../shared/types";

export interface MockDoc {
  id: string;
  data: Record<string, unknown>;
}

export interface FirebaseMockOptions {
  user?: AuthUser | null;
  docs?: MockDoc[];
  authError?: boolean;
  snapshotError?: boolean;
}

// window.firebaseModules に差し込むテスト用モック。
// onAuthStateChanged / onSnapshot は同期的にコールバックを呼び、
// 認証済み・データ取得済みの状態まで一気に遷移させる。
export const createFirebaseMock = (options: FirebaseMockOptions = {}) => {
  const {
    user = { uid: "test-user" },
    docs = [],
    authError = false,
    snapshotError = false,
  } = options;

  return {
    initializeApp: vi.fn(() => ({})),
    getAuth: vi.fn(() => ({})),
    getFirestore: vi.fn(() => ({})),
    signInAnonymously: vi.fn(() =>
      authError
        ? Promise.reject(new Error("auth blocked"))
        : Promise.resolve({ user }),
    ),
    onAuthStateChanged: vi.fn(
      (_auth: unknown, callback: (u: AuthUser | null) => void) => {
        callback(user);
        return vi.fn();
      },
    ),
    collection: vi.fn(() => ({})),
    query: vi.fn(() => ({})),
    orderBy: vi.fn(() => ({})),
    onSnapshot: vi.fn(
      (
        _ref: unknown,
        onNext: (snapshot: {
          docs: { id: string; data: () => Record<string, unknown> }[];
        }) => void,
        onError?: (error: Error) => void,
      ) => {
        if (snapshotError) {
          onError?.(new Error("permission denied"));
        } else {
          onNext({
            docs: docs.map((d) => ({ id: d.id, data: () => d.data })),
          });
        }
        return vi.fn();
      },
    ),
    addDoc: vi.fn(() => Promise.resolve({ id: "new-doc" })),
    doc: vi.fn(() => ({})),
    deleteDoc: vi.fn(() => Promise.resolve()),
  };
};
