import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';
import { formatMoney } from '../utils/currency';

export default function SummaryCards({ totalIncome, totalExpense, balance, savingsRate, currency, exchangeRate }) {
  const cards = [
    {
      label: 'Balance Disponible',
      value: formatMoney(balance, currency, exchangeRate),
      sub: balance >= 0 ? 'Flujo positivo este mes' : 'Gastos superan ingresos',
      icon: Wallet,
      accent: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
    },
    {
      label: 'Ingresos del Mes',
      value: formatMoney(totalIncome, currency, exchangeRate),
      sub: 'Salario + proyectos freelance',
      icon: TrendingUp,
      accent: 'text-cyan-600 dark:text-cyan-400',
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/20',
    },
    {
      label: 'Gastos del Mes',
      value: formatMoney(totalExpense, currency, exchangeRate),
      sub: 'Fijos y variables registrados',
      icon: TrendingDown,
      accent: 'text-rose-600 dark:text-rose-400',
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/20',
    },
    {
      label: 'Tasa de Ahorro',
      value: `${savingsRate.toFixed(1)}%`,
      sub: savingsRate >= 20 ? 'Por encima de la meta (20%)' : 'Meta recomendada: 20%',
      icon: PiggyBank,
      accent: 'text-indigo-600 dark:text-indigo-400',
      bg: 'bg-indigo-500/10',
      border: 'border-indigo-500/20',
    },
  ];

  return (
    <section aria-label="Resumen financiero" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {card.label}
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight tabular-nums text-slate-900 dark:text-white truncate">
                  {card.value}
                </p>
              </div>
              <div className={`shrink-0 p-2.5 rounded-xl border ${card.bg} ${card.border}`}>
                <Icon className={`w-5 h-5 ${card.accent}`} />
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">{card.sub}</p>
          </div>
        );
      })}
    </section>
  );
}
