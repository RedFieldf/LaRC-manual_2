import type { SeedingRecord } from "../types";

export interface DayTotals {
  cellByDensity: Record<string, number>;
  collagen: number;
}

// 日別合計計算（心筋細胞は密度ごとに集計、コラーゲンは総量）
export const calculateDayTotals = (records: SeedingRecord[]): DayTotals =>
  records.reduce<DayTotals>(
    (acc, curr) => {
      const density =
        curr.density && curr.density.trim() !== "" ? curr.density : "未指定";
      const vol = Number(curr.cellVol) || 0;
      return {
        collagen: acc.collagen + (Number(curr.collagenVol) || 0),
        cellByDensity: {
          ...acc.cellByDensity,
          [density]: (acc.cellByDensity[density] ?? 0) + vol,
        },
      };
    },
    { cellByDensity: {}, collagen: 0 },
  );
