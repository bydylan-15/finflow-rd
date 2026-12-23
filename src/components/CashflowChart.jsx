import { useState } from 'react';
import { formatCompact, formatMoney } from '../utils/currency';

export default function CashflowChart({ history, currentIncome, currentExpense, currency, exchangeRate }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const data = [
    ...history,
    { month: 'Dic', income: currentIncome, expense: currentExpense },
  ];

  const maxVal = Math.max(10000, ...data.flatMap((d) => [d.income, d.expense])) * 1.12;
  const chartH = 190;
  const chartW = 540;
  const padL = 66;
  const padR = 16;
  const padT = 16;
  const padB = 30;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;
  const groupW = innerW / data.length;
  const barW = Math.min(22, groupW * 0.28);

  const gridSteps = [0, 0.25, 0.5, 0.75, 1];
  const activeItem = hoveredIdx !== null ? data[hoveredIdx] : data[data.length - 1];

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">Flujo de Caja (6 meses)</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Comparativa mensual de ingresos vs. gastos — pasa el cursor para detalle
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
            <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500 inline-block" /> Ingresos
          </span>
          <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
            <span className="w-2.5 h-2.5 rounded-xs bg-rose-500 inline-block" /> Gastos
          </span>
        </div>
      </div>

      {/* Live readout strip */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 dark:bg-slate-800/70 px-3.5 py-2 text-xs">
        <span className="font-semibold text-slate-700 dark:text-slate-200">
          Mes: {activeItem.month} 2026
        </span>
        <div className="flex flex-wrap items-center gap-4 tabular-nums">
          <span className="text-emerald-600 dark:text-emerald-400 font-medium">
            +{formatMoney(activeItem.income, currency, exchangeRate)}
          </span>
          <span className="text-rose-600 dark:text-rose-400 font-medium">
            -{formatMoney(activeItem.expense, currency, exchangeRate)}
          </span>
          <span className="font-semibold text-slate-800 dark:text-slate-100">
            Neto: {formatMoney(activeItem.income - activeItem.expense, currency, exchangeRate)}
          </span>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full min-w-[320px] h-auto" role="img" aria-label="Gráfico de barras de flujo de caja">
          {gridSteps.map((step) => {
            const y = padT + innerH * (1 - step);
            const val = maxVal * step;
            return (
              <g key={step}>
                <line
                  x1={padL}
                  y1={y}
                  x2={chartW - padR}
                  y2={y}
                  className="stroke-slate-200 dark:stroke-slate-800"
                  strokeDasharray={step === 0 ? undefined : '3 3'}
                />
                <text
                  x={padL - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-400 dark:fill-slate-500 text-[10px] tabular-nums"
                >
                  {formatCompact(val, currency, exchangeRate)}
                </text>
              </g>
            );
          })}

          {data.map((d, idx) => {
            const cx = padL + groupW * idx + groupW / 2;
            const incH = Math.max(2, (d.income / maxVal) * innerH);
            const expH = Math.max(2, (d.expense / maxVal) * innerH);
            const isActive = hoveredIdx === idx || (hoveredIdx === null && idx === data.length - 1);

            return (
              <g
                key={d.month}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => setHoveredIdx(idx)}
              >
                <rect
                  x={padL + groupW * idx + 4}
                  y={padT}
                  width={groupW - 8}
                  height={innerH}
                  rx="8"
                  className={isActive ? 'fill-slate-100/80 dark:fill-slate-800/60' : 'fill-transparent'}
                />
                <rect
                  x={cx - barW - 2}
                  y={padT + innerH - incH}
                  width={barW}
                  height={incH}
                  rx="4"
                  className="fill-emerald-500 transition-all duration-300"
                  opacity={isActive ? 1 : 0.78}
                />
                <rect
                  x={cx + 2}
                  y={padT + innerH - expH}
                  width={barW}
                  height={expH}
                  rx="4"
                  className="fill-rose-500 transition-all duration-300"
                  opacity={isActive ? 1 : 0.78}
                />
                <text
                  x={cx}
                  y={chartH - 8}
                  textAnchor="middle"
                  className={`text-[11px] font-medium ${
                    isActive
                      ? 'fill-slate-900 dark:fill-white font-semibold'
                      : 'fill-slate-500 dark:fill-slate-400'
                  }`}
                >
                  {d.month}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
