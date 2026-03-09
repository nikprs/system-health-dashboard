# System Health Dashboard

Ein hochmodernes System-Health-Dashboard mit React (Vite) und Tailwind CSS.

## Features

- **Dark-Mode Layout** mit Glassmorphism-Effekt (transparente Karten mit backdrop-blur)
- **Lucide-React Icons** für CPU, RAM, HDD, Network
- **Recharts AreaChart** für animierte CPU-Last der letzten 30 Sekunden
- **KPI-Cards** für:
  - CPU: Prozentanzeige + Trend-Graph
  - RAM: Horizontaler Progress-Balken (Shadcn-Style)
  - Storage: Donut-Chart für Festplattenbelegung
  - Uptime: Counter im Footer
- **API-Integration** mit 2-Sekunden-Intervall via useEffect
- **Mock API Server** für localhost:5000/stats

## Quick Start

### 1. Entwicklungsserver starten

```bash
# Starte den Mock API Server
npm run server

# Starte das React Frontend (in einem neuen Terminal)
npm run dev
```

### 2. Anwendung aufrufen

- Frontend: http://localhost:5173
- API: http://localhost:5000/stats

## Projektstruktur

```
src/
├── components/
│   ├── CPUCard.tsx      # CPU KPI-Karte mit Trend
│   ├── RAMCard.tsx      # RAM KPI-Karte mit Progress-Bar
│   ├── StorageCard.tsx  # Storage KPI-Karte mit Donut-Chart
│   ├── UptimeCard.tsx   # Uptime KPI-Karte
│   └── CPUChart.tsx     # AreaChart für CPU-Historie
├── hooks/
│   └── useSystemStats.ts # Custom Hook für API-Aufrufe
├── types.ts             # TypeScript Typen
└── App.tsx             # Hauptkomponente
```

## Technologien

- **React 19** mit **TypeScript**
- **Vite** als Build-Tool
- **Tailwind CSS** für Styling
- **Lucide React** für Icons
- **Recharts** für Charts
- **Express** für Mock API

## API Endpoints

### GET /stats

Gibt aktuelle Systemstatistiken zurück:

```json
{
  "cpu": {
    "usage": 45.2,
    "cores": 8
  },
  "ram": {
    "used": 8589934592,
    "total": 17179869184,
    "percentage": 50.0
  },
  "storage": {
    "used": 322122547200,
    "total": 1073741824000,
    "percentage": 30.0
  },
  "uptime": 86400,
  "timestamp": 1677614400000
}
```

## Customization

### Farben anpassen

Die Farben können in den jeweiligen Komponenten angepasst werden:
- CPU: `text-blue-400` und `bg-blue-400`
- RAM: `text-green-400` und `bg-green-400`
- Storage: `text-purple-400` und `bg-purple-400`
- Uptime: `text-yellow-400`

### Glassmorphism-Effekt

Der Glassmorphism-Effekt ist in `src/index.css` definiert:

```css
.glass-card {
  @apply bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl;
}
```

## Production Build

```bash
npm run build
npm run preview
```
