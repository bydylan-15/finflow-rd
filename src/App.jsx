import { useEffect, useMemo, useState } from 'react';
import { Plus, Moon, Sun, RotateCcw, Landmark } from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { INITIAL_TRANSACTIONS, INITIAL_GOALS, HISTORICAL_CASHFLOW } from './data/initialData';
import { DEFAULT_EXCHANGE_RATE } from './utils/currency';
import SummaryCards from './components/SummaryCards';
import CashflowChart from './components/CashflowChart';
import CategoryBreakdown from './components/CategoryBreakdown';
import SavingsGoals from './components/SavingsGoals';
import TransactionList from './components/TransactionList';
import TransactionModal from './components/TransactionModal';

export default function App() {
  const [transactions, setTransactions] = useLocalStorage('finflow_tx_v1', INITIAL_TRANSACTIONS);
  const [goals, setGoals] = useLocalStorage('finflow_goals_v1', INITIAL_GOALS);
  const [currency, setCurrency] = useLocalStorage('finflow_currency_v1', 'DOP');
  const [darkMode, setDarkMode] = useLocalStorage('finflow_dark_v1', true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const metrics = useMemo(() => {
    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    const balance = totalIncome - totalExpense;
    const savingsRate = totalIncome > 0 ? Math.max(0, (balance / totalIncome) * 100) : 0;
    return { totalIncome, totalExpense, balance, savingsRate };
  }, [transactions]);

  const handleSaveTransaction = (tx) => {
    setTransactions((prev) => {
      const exists = prev.some((item) => item.id === tx.id);
      return exists ? prev.map((item) => (item.id === tx.id ? tx : item)) : [tx, ...prev];
    });
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  };

  const handleEditTransaction = (tx) => {
    setEditingTx(tx);
    setModalOpen(true);
  };

  const handleContributeGoal = (goalId, amountDOP) => {
    setGoals((prev) =>
      prev.map((g) =>
        g.id === goalId ? { ...g, saved: Math.min(g.target, g.saved + amountDOP) } : g
      )
    );
  };

  const handleResetDemo = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setGoals(INITIAL_GOALS);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-white/85 dark:bg-slate-950/85 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white shadow-sm">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight leading-none">
                FinFlow <span className="text-emerald-600 dark:text-emerald-400">RD</span>
              </h1>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Dashboard Financiero Personal · Tasa ref. RD${DEFAULT_EXCHANGE_RATE}/US$
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Currency Switch */}
            <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5 text-xs font-semibold">
              {['DOP', 'USD'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    currency === code
                      ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {code === 'DOP' ? 'RD$' : 'US$'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleResetDemo}
              title="Restaurar datos de ejemplo"
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((v) => !v)}
              title="Cambiar tema claro/oscuro"
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                setEditingTx(null);
                setModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Nuevo movimiento
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <SummaryCards
          totalIncome={metrics.totalIncome}
          totalExpense={metrics.totalExpense}
          balance={metrics.balance}
          savingsRate={metrics.savingsRate}
          currency={currency}
          exchangeRate={DEFAULT_EXCHANGE_RATE}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7">
            <CashflowChart
              history={HISTORICAL_CASHFLOW}
              currentIncome={metrics.totalIncome}
              currentExpense={metrics.totalExpense}
              currency={currency}
              exchangeRate={DEFAULT_EXCHANGE_RATE}
            />
          </div>
          <div className="lg:col-span-5">
            <CategoryBreakdown
              transactions={transactions}
              currency={currency}
              exchangeRate={DEFAULT_EXCHANGE_RATE}
            />
          </div>
        </div>

        <SavingsGoals
          goals={goals}
          onContribute={handleContributeGoal}
          currency={currency}
          exchangeRate={DEFAULT_EXCHANGE_RATE}
        />

        <TransactionList
          transactions={transactions}
          onEdit={handleEditTransaction}
          onDelete={handleDeleteTransaction}
          currency={currency}
          exchangeRate={DEFAULT_EXCHANGE_RATE}
        />
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 py-6 border-t border-slate-200/70 dark:border-slate-800/70 text-center text-xs text-slate-500 dark:text-slate-400">
        FinFlow RD · Construido con React 19, Vite y Tailwind CSS · Proyecto de Portafolio por Dylan Cabrera
      </footer>

      <TransactionModal
        isOpen={modalOpen}
        initialTx={editingTx}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveTransaction}
        currency={currency}
        exchangeRate={DEFAULT_EXCHANGE_RATE}
      />
    </div>
  );
}
