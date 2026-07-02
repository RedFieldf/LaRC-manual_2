import { useEffect, useState } from "react";
import type { AuthUser } from "@/shared/types";
import type { SeedingRecord } from "../types";

const COLLECTION_PATH = ["public", "data", "seeding_reservations"] as const;

// 匿名認証と播種データの購読・書き込みを担うフック。
// Firebase の初期化は firebase.ts（エントリ）が window 経由で済ませている。
export function useSeedingRecords() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [records, setRecords] = useState<SeedingRecord[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. Firebase ログイン監視
  useEffect(() => {
    const { signInAnonymously, onAuthStateChanged } = window.firebaseModules;
    signInAnonymously(window.auth).catch((e: any) =>
      console.error("Auth Error:", e),
    );

    const unsubscribe = onAuthStateChanged(
      window.auth,
      (u: AuthUser | null) => {
        setUser(u);
      },
    );
    return () => unsubscribe();
  }, []);

  // 2. データ監視
  useEffect(() => {
    if (!user) return;
    setLoading(true);

    const { collection, query, orderBy, onSnapshot } = window.firebaseModules;
    const q = query(
      collection(window.db, "artifacts", window.appId, ...COLLECTION_PATH),
      orderBy("createdAt", "asc"),
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot: any) => {
        const data = snapshot.docs.map((doc: any) => ({
          id: doc.id,
          ...doc.data(),
        })) as SeedingRecord[];
        setRecords(data);
        setLoading(false);
      },
      (error: any) => {
        console.error("DB Error:", error);
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, [user]);

  const addRecord = async (
    data: Omit<SeedingRecord, "id">,
  ): Promise<boolean> => {
    const { collection, addDoc } = window.firebaseModules;
    try {
      await addDoc(
        collection(window.db, "artifacts", window.appId, ...COLLECTION_PATH),
        data,
      );
      return true;
    } catch (e) {
      console.error("Add Error:", e);
      return false;
    }
  };

  const deleteRecord = async (docId: string): Promise<boolean> => {
    const { doc, deleteDoc } = window.firebaseModules;
    try {
      await deleteDoc(
        doc(window.db, "artifacts", window.appId, ...COLLECTION_PATH, docId),
      );
      return true;
    } catch (e) {
      console.error("Delete Error:", e);
      return false;
    }
  };

  return { user, records, loading, addRecord, deleteRecord };
}
