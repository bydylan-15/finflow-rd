export const DEFAULT_EXCHANGE_RATE = 61.5; // 1 USD = 61.50 DOP (referencia)

export function formatMoney(amountDOP, currency = 'DOP', exchangeRate = DEFAULT_EXCHANGE_RATE) {
  const converted = currency === 'USD' ? amountDOP / exchangeRate : amountDOP;
  const formatted = new Intl.NumberFormat('es-DO', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(converted));

  const prefix = currency === 'USD' ? 'US$' : 'RD$';
  return `${converted < 0 ? '-' : ''}${prefix}${formatted}`;
}

export function formatCompact(amountDOP, currency = 'DOP', exchangeRate = DEFAULT_EXCHANGE_RATE) {
  const converted = currency === 'USD' ? amountDOP / exchangeRate : amountDOP;
  const prefix = currency === 'USD' ? 'US$' : 'RD$';
  if (Math.abs(converted) >= 1000) {
    return `${prefix}${(converted / 1000).toFixed(1)}k`;
  }
  return `${prefix}${Math.round(converted)}`;
}

export function exportTransactionsCSV(transactions, currency, exchangeRate) {
  const headers = ['Fecha', 'Descripción', 'Categoría', 'Tipo', `Monto (${currency})`, 'Nota'];
  const rows = transactions.map((t) => {
    const val = currency === 'USD' ? (t.amount / exchangeRate).toFixed(2) : t.amount.toFixed(2);
    const escape = (s) => `"${String(s ?? '').replace(/"/g, '""')}"`;
    return [
      t.date,
      escape(t.title),
      escape(t.category),
      t.type === 'income' ? 'Ingreso' : 'Gasto',
      t.type === 'income' ? val : `-${val}`,
      escape(t.note),
    ].join(',');
  });

  const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `finflow-rd-movimientos-${currency.toLowerCase()}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
