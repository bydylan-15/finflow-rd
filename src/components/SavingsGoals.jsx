import { Plus, Target, CheckCircle2 } from 'lucide-react';
import { formatMoney } from '../utils/currency';

export default function SavingsGoals({ goals, onContribute, currency, exchangeRate }) {
  const stepDOP = currency === 'USD' ? Math.round(25 * exchangeRate) : 2000;
  const stepLabel = currency === 'USD' ? '+US$25' : '+RD$2,000';

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-emerald-500" />
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">Metas de Ahorro</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Registra aportes rápidos y sigue tu progreso</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {goals.map((goal) => {
          const pct = Math.min(100, Math.round((goal.saved / goal.target) * 100));
          const completed = goal.saved >= goal.target;
          return (
            <div
              key={goal.id}
              className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{goal.name}</h3>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400 shrink-0">
                    {goal.deadline}
                  </span>
                </div>
                <div className="mt-2 flex items-baseline justify-between text-xs tabular-nums">
                  <span className="font-bold text-slate-900 dark:text-white">
                    {formatMoney(goal.saved, currency, exchangeRate)}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    de {formatMoney(goal.target, currency, exchangeRate)}
                  </span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, backgroundColor: goal.accent }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-semibold tabular-nums" style={{ color: goal.accent }}>
                  {completed ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" /> ¡Meta lograda!
                    </span>
                  ) : (
                    `${pct}% completado`
                  )}
                </span>
                <button
                  type="button"
                  disabled={completed}
                  onClick={() => onContribute(goal.id, stepDOP)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <Plus className="w-3 h-3" /> {stepLabel}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
