# FinFlow RD — Dashboard Financiero Personal

Aplicación web moderna de control financiero personal diseñada con enfoque en el mercado dominicano (**RD$ / US$**), creada con **React 19**, **Vite** y **Tailwind CSS**.

**Demo en vivo:** [bydylan-15.github.io/finflow-rd](https://bydylan-15.github.io/finflow-rd/)

## Características principales

- **Cambio instantáneo de moneda (RD$ ↔ US$):** Conversión reactiva en todos los KPIs, gráficos, metas de ahorro y exportación CSV.
- **CRUD completo con persistencia local:** Crea, edita y elimina ingresos o gastos sincronizados automáticamente mediante un custom hook (`useLocalStorage`).
- **Analítica interactiva sin librerías pesadas:** Gráfico de barras de flujo de caja a 6 meses y gráfico circular de distribución por categorías construidos en SVG puro.
- **Búsqueda y filtros en tiempo real:** Filtrado por texto, tipo de movimiento, categoría y ordenamiento optimizado con `useMemo`.
- **Metas de ahorro interactivas:** Registra aportes rápidos y visualiza el progreso en vivo.
- **Exportación a CSV y modo Claro/Oscuro:** Compatible con Excel/Google Sheets (UTF-8 BOM) y responsive mobile-first.

## Stack Tecnológico

- **React 19** (Hooks: `useState`, `useEffect`, `useMemo`, custom hooks)
- **Vite 6**
- **Tailwind CSS v4**
- **Lucide React** (iconografía)

## Estructura del Proyecto

```text
finflow-rd/
├── index.html
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── SummaryCards.jsx
    │   ├── CashflowChart.jsx
    │   ├── CategoryBreakdown.jsx
    │   ├── SavingsGoals.jsx
    │   ├── TransactionList.jsx
    │   └── TransactionModal.jsx
    ├── data/
    │   └── initialData.js
    ├── hooks/
    │   └── useLocalStorage.js
    └── utils/
        └── currency.js
```

## Ejecución local

```bash
npm install
npm run dev
```

## Compilar para producción

```bash
npm run build
```
