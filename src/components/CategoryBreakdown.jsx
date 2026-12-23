import { CATEGORY_MAP } from '../data/initialData';
import { formatCompact, formatMoney } from '../utils/currency';

export default function CategoryBreakdown({ transactions, currency, exchangeRate }) {
  const expenses = transactions.filter((t) => t.type === 'expense');
  const total = expenses.reduce((sum, t) => sum + t.amount, 0);

  const grouped = Object.values(
    expenses.reduce((acc, t) => {
      if (!acc[t.category]) {
        const meta = CATEGORY_MAP[t.category] || { label: t.category, color: '#64748b' };
        acc[t.category] = { id: t.category, label: meta.label, color: meta.color, amount: 0 };
      }
      acc[t.category].amount += t.amount;
      return acc;
    }, {})
  ).sort((a, b) => b.amount - a.amount);

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let accumulated = 0;

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs flex flex-col justify-between">
      <div>
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">Distribución de Gastos</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">Porcentaje por categoría este mes</p>
      </div>

      {grouped.length === 0 ? (
        <p className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
          Aún no hay gastos registrados.
        </p>
      ) : (
        <div className="mt-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-5">
          <div className="relative shrink-0 w-36 h-36 flex items-center justify-center">
            <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90" role="img" aria-label="Gráfico circular de gastos">
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                strokeWidth="16"
                className="stroke-slate-100 dark:stroke-slate-800"
              />
              {grouped.map((item) => {
                const ratio = total > 0 ? item.amount / total : 0;
                const dash = ratio * circumference;
                const offset = -accumulated * circumference;
                accumulated += ratio;
                return (
                  <circle
                    key={item.id}
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke={item.color}
                    strokeWidth="16"
                    strokeDasharray={`${Math.max(0, dash - 2)} ${circumference}`}
                    strokeDashoffset={offset}
                    strokeLinecap="butt"
                    className="transition-all duration-500"
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-3" title={formatMoney(total, currency, exchangeRate)}>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">Total</span>
              <span className="text-xs font-bold tabular-nums text-slate-900 dark:text-white">
                {formatCompact(total, currency, exchangeRate)}
              </span>
            </div>
          </div>

          <ul className="w-full space-y-2.5 flex-1 min-w-0">
            {grouped.slice(0, 5).map((item) => {
              const pct = total > 0 ? Math.round((item.amount / total) * 100) : 0;
              return (
                <li key={item.id} className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="flex items-center gap-2 truncate text-slate-700 dark:text-slate-200 font-medium">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    <span className="shrink-0 tabular-nums text-slate-500 dark:text-slate-400">
                      {pct}% · <strong className="text-slate-800 dark:text-slate-100">{formatMoney(item.amount, currency, exchangeRate)}</strong>
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%`, backgroundColor: item.color }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
