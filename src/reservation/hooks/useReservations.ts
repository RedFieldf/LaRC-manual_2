import { useEffect, useState } from "react";
import type { AuthUser } from "@/shared/types";
import type { AppStatus, Reservation } from "../types";

const COLLECTION_PATH = ["public", "data", "mea_reservations"] as const;

// Firebase の初期化・匿名認証・予約データ購読・書き込みをまとめて担うフック。
// 画面側は返り値の状態とアクションだけを扱う。
export function useReservations() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [db, setDb] = useState<any>(null);
  const [appId, setAppId] = useState<string | null>(null);
  const [allReservations, setAllReservations] = useState<Reservation[]>([]);
  const [status, setStatus] = useState<AppStatus>("initializing");
  const [authError, setAuthError] = useState<{ message?: string } | null>(
    null,
  );
  const [sdkError, setSdkError] = useState(false);
  const [dbError, setDbError] = useState(false);

  // 初期化と認証
  useEffect(() => {
    const initFirebase = async () => {
      if (!window.firebaseModules) {
        setSdkError(true);
        setStatus("error");
        return;
      }
      const {
        initializeApp,
        getAuth,
        signInAnonymously,
        onAuthStateChanged,
        getFirestore,
      } = window.firebaseModules;
      const firebaseConfig = JSON.parse(window.__firebase_config || "{}");
      const app = initializeApp(firebaseConfig);
      const auth = getAuth(app);
      const firestore = getFirestore(app);
      const currentAppId =
        typeof window.__app_id !== "undefined"
          ? window.__app_id
          : "default-app-id";
      setDb(firestore);
      setAppId(currentAppId);

      // 認証開始
      setStatus("authenticating");
      try {
        await signInAnonymously(auth);
      } catch (e) {
        console.error("Auth Error:", e);
        setAuthError(e as { message?: string });
        setStatus("error");
        return;
      }

      onAuthStateChanged(auth, (u: AuthUser | null) => {
        if (u) setUser(u);
      });
    };

    let retries = 0;
    const checkFirebase = setInterval(() => {
      if (window.firebaseModules) {
        clearInterval(checkFirebase);
        initFirebase();
      } else if (retries > 50) {
        clearInterval(checkFirebase);
        setSdkError(true);
        setStatus("error");
      }
      retries++;
    }, 100);
    return () => clearInterval(checkFirebase);
  }, []);

  // データ取得
  useEffect(() => {
    if (!db || !user || !appId) return;
    setStatus("loading_data");

    const { collection, onSnapshot } = window.firebaseModules;
    const reservationsRef = collection(
      db,
      "artifacts",
      appId,
      ...COLLECTION_PATH,
    );

    // タイムアウト設定（もしDBが作成されていなくてスタックする場合用）
    const timeoutId = setTimeout(() => {
      if (status === "loading_data") {
        setDbError(true);
        setStatus("error");
      }
    }, 8000);

    const unsubscribe = onSnapshot(
      reservationsRef,
      (snapshot: any) => {
        clearTimeout(timeoutId);
        const data = snapshot.docs.map((doc: any) => ({
          id: doc.id,
          ...doc.data(),
        })) as Reservation[];
        setAllReservations(data);
        setStatus("ready");
        setDbError(false);
      },
      (error: any) => {
        clearTimeout(timeoutId);
        console.error("DB Error:", error);
        // 権限エラーなど
        setDbError(true);
        setStatus("error");
      },
    );
    return () => {
      clearTimeout(timeoutId);
      unsubscribe();
    };
  }, [db, user, appId]);

  const addReservation = async (
    data: Record<string, string>,
  ): Promise<boolean> => {
    const { collection, addDoc } = window.firebaseModules;
    try {
      await addDoc(
        collection(db, "artifacts", appId, ...COLLECTION_PATH),
        data,
      );
      return true;
    } catch (e) {
      console.error("Add Error:", e);
      return false;
    }
  };

  const deleteReservation = async (id: string): Promise<boolean> => {
    const { doc, deleteDoc } = window.firebaseModules;
    try {
      await deleteDoc(doc(db, "artifacts", appId, ...COLLECTION_PATH, id));
      return true;
    } catch (e) {
      console.error("Delete Error:", e);
      return false;
    }
  };

  return {
    user,
    status,
    authError,
    sdkError,
    dbError,
    allReservations,
    addReservation,
    deleteReservation,
  };
}
