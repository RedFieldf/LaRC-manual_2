import type { DayTotals } from "../../lib/totals";

// 選択日の合計表示パネル（心筋細胞は密度別、コラーゲンは総量）
export function DayTotalsPanel({ totals }: { totals: DayTotals }) {
  return (
    <div className="bg-teal-50 p-4 border-b border-teal-100 shadow-inner shrink-0">
      <div className="flex justify-between items-start">
        <div className="flex-1 text-center border-r border-teal-200 pr-2">
          <p className="text-xs text-teal-600 font-bold mb-1">
            心筋細胞 (密度別合計)
          </p>
          {Object.keys(totals.cellByDensity).length === 0 ? (
            <p className="text-xl font-bold text-teal-800">
              0 <span className="text-sm">µl</span>
            </p>
          ) : (
            <div className="text-sm text-teal-800 text-left inline-block w-full px-2">
              {Object.entries(totals.cellByDensity).map(([density, vol]) => (
                <div
                  key={density}
                  className="flex justify-between gap-2 border-b border-teal-100 last:border-0 py-0.5"
                >
                  <span
                    className="font-medium truncate text-xs"
                    title={density}
                  >
                    {density}
                  </span>
                  <span className="font-bold whitespace-nowrap">
                    {vol.toLocaleString()} µl
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="flex-1 text-center pl-2 flex flex-col justify-center">
          <p className="text-xs text-orange-600 font-bold mb-1">
            コラーゲン (合計)
          </p>
          <p className="text-2xl font-bold text-orange-800">
            {totals.collagen.toLocaleString()} <span className="text-sm">µl</span>
          </p>
        </div>
      </div>
    </div>
  );
}
