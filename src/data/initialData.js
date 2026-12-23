export const CATEGORIES = [
  { id: 'Salario', label: 'Salario', color: '#10b981', type: 'income' },
  { id: 'Freelance', label: 'Freelance Web', color: '#06b6d4', type: 'income' },
  { id: 'Vivienda', label: 'Vivienda & Servicios', color: '#6366f1', type: 'expense' },
  { id: 'Alimentación', label: 'Alimentación', color: '#f59e0b', type: 'expense' },
  { id: 'Transporte', label: 'Transporte', color: '#3b82f6', type: 'expense' },
  { id: 'Educación', label: 'Universidad & Cursos', color: '#a855f7', type: 'expense' },
  { id: 'Tecnología', label: 'Tecnología & SaaS', color: '#ec4899', type: 'expense' },
  { id: 'Ocio', label: 'Ocio & Salidas', color: '#ef4444', type: 'expense' },
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

// Base amounts stored in Dominican Pesos (DOP)
export const INITIAL_TRANSACTIONS = [
  {
    id: 'tx-1',
    title: 'Proyecto Landing Page (Cliente RD)',
    category: 'Freelance',
    type: 'income',
    amount: 28500,
    date: '2026-12-20',
    note: 'Entrega final Dylan Web Solutions',
  },
  {
    id: 'tx-2',
    title: 'Nómina Quincenal — Desarrollo Junior',
    category: 'Salario',
    type: 'income',
    amount: 32000,
    date: '2026-12-15',
    note: 'Depósito directo quincena dic',
  },
  {
    id: 'tx-3',
    title: 'Supermercado Nacional',
    category: 'Alimentación',
    type: 'expense',
    amount: 7450,
    date: '2026-12-18',
    note: 'Compra semanal del hogar',
  },
  {
    id: 'tx-4',
    title: 'Internet Fibra Óptica & Luz',
    category: 'Vivienda',
    type: 'expense',
    amount: 4800,
    date: '2026-12-14',
    note: 'Servicios mensuales',
  },
  {
    id: 'tx-5',
    title: 'Cuota Mensual UNICDA',
    category: 'Educación',
    type: 'expense',
    amount: 9200,
    date: '2026-12-10',
    note: 'Ingeniería de Software',
  },
  {
    id: 'tx-6',
    title: 'Dominio + Hosting Vercel / GitHub',
    category: 'Tecnología',
    type: 'expense',
    amount: 1650,
    date: '2026-12-09',
    note: 'Renovación anual de dominio',
  },
  {
    id: 'tx-7',
    title: 'Combustible y Transporte',
    category: 'Transporte',
    type: 'expense',
    amount: 3600,
    date: '2026-12-12',
    note: 'San Cristóbal — Santo Domingo',
  },
  {
    id: 'tx-8',
    title: 'Mantenimiento Sitio E-commerce',
    category: 'Freelance',
    type: 'income',
    amount: 12000,
    date: '2026-12-05',
    note: 'Soporte mensual + optimización móvil',
  },
  {
    id: 'tx-9',
    title: 'Cena con amigos & Cine',
    category: 'Ocio',
    type: 'expense',
    amount: 2900,
    date: '2026-12-19',
    note: 'Salida fin de semana',
  },
];

export const INITIAL_GOALS = [
  {
    id: 'goal-1',
    name: 'Fondo de Emergencia',
    target: 120000,
    saved: 74000,
    accent: '#10b981',
    deadline: 'Jun 2027',
  },
  {
    id: 'goal-2',
    name: 'Upgrade Laptop Dev (16GB+)',
    target: 75000,
    saved: 52500,
    accent: '#6366f1',
    deadline: 'Mar 2027',
  },
  {
    id: 'goal-3',
    name: 'Certificación Cloud / React',
    target: 18500,
    saved: 13000,
    accent: '#06b6d4',
    deadline: 'Feb 2027',
  },
];

export const HISTORICAL_CASHFLOW = [
  { month: 'Jul', income: 48000, expense: 31500 },
  { month: 'Ago', income: 52000, expense: 34200 },
  { month: 'Sep', income: 56500, expense: 33800 },
  { month: 'Oct', income: 61000, expense: 36100 },
  { month: 'Nov', income: 64500, expense: 35400 },
];
