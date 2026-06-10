# Category Management Dashboard

Dashboard de análisis de ventas por categoría y SKU. Lee un CSV externo, calcula métricas con Pandas y las expone via FastAPI a un frontend React + Recharts.

## Arquitectura

```
[ventas.csv]  ──▶  data_loader.py  ──▶  metrics.py  ──▶  FastAPI routers  ──▶  React + Recharts
(fuera del repo)    Singleton cache      Pandas puro      HTTP / Pydantic       Hooks + Charts
```

## Stack

| Capa | Tecnología |
|---|---|
| Backend | Python 3.11 · FastAPI · Pandas · Pydantic |
| Frontend | React 19 · TypeScript · Vite · Recharts · TanStack Query · Tailwind CSS |
| Datos | CSV externo (ruta configurable por entorno) |

## Prerrequisitos

- Python ≥ 3.11
- Node.js ≥ 18
- Un archivo CSV con las columnas: `fecha, categoria, sku, producto, unidades, monto`

## Estructura del proyecto

```
Category-Management/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app, CORS, rutas
│   │   ├── config.py            # Lee CSV_PATH del .env
│   │   ├── routers/             # summary · categories · sales
│   │   ├── services/
│   │   │   ├── data_loader.py   # Lee el CSV y lo cachea en memoria
│   │   │   └── metrics.py       # Toda la lógica Pandas
│   │   └── schemas/
│   │       └── responses.py     # Modelos Pydantic de respuesta
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   └── src/
│       ├── api/                 # Cliente Axios
│       ├── hooks/               # useSummary · useCategories · useTrend
│       ├── components/
│       │   ├── charts/          # SalesBarChart · TrendLineChart · SharePieChart
│       │   └── ui/              # KPICard · CategoryTable
│       └── pages/               # Overview · Categories · SKUs
└── README.md

# CSV vive FUERA del repo — ruta configurada en backend/.env
```

## Instalación

### Backend

```bash
cd backend

# Crear y activar entorno virtual
python -m venv .venv
.venv\Scripts\activate          # Windows
# source .venv/bin/activate     # macOS / Linux

# Instalar dependencias
pip install -r requirements.txt
```

### Frontend

```bash
cd frontend
npm install
```

## Configuración

El backend necesita saber dónde está el CSV. Copia el archivo de ejemplo y edita la ruta:

```bash
cd backend
copy .env.example .env          # Windows
# cp .env.example .env          # macOS / Linux
```

Edita `backend/.env`:

```env
CSV_PATH=../../data/ventas.csv  # ruta relativa desde backend/ o absoluta
```

El CSV debe tener exactamente estas columnas:

```
fecha,categoria,sku,producto,unidades,monto
2024-01-07,Bebidas,BEB-001,Agua mineral 500ml,397,4628.23
```

## Ejecución

Abre dos terminales:

**Terminal 1 — Backend**

```bash
cd backend
.venv\Scripts\activate
uvicorn app.main:app --reload
# API disponible en http://localhost:8000
# Docs interactivos en http://localhost:8000/docs
```

**Terminal 2 — Frontend**

```bash
cd frontend
npm run dev
# Dashboard disponible en http://localhost:5173
```

## API — Endpoints

| Método | Endpoint | Descripción |
|---|---|---|
| `GET` | `/api/summary` | KPIs globales (ventas, unidades, categorías, SKUs) |
| `GET` | `/api/categories` | Lista de categorías con métricas agregadas |
| `GET` | `/api/categories/{id}/skus` | SKUs de una categoría ordenados por ventas |
| `GET` | `/api/sales/trend` | Serie de tiempo de ventas (mensual o semanal) |
| `POST` | `/api/reload` | Recarga el CSV sin reiniciar el servidor |

### Parámetros de consulta

| Endpoint | Parámetro | Valores | Default |
|---|---|---|---|
| `/api/summary` | `fecha_inicio`, `fecha_fin` | `YYYY-MM-DD` | — |
| `/api/categories` | `sort_by` | `ventas` · `unidades` · `skus` | `ventas` |
| `/api/categories` | `order` | `asc` · `desc` | `desc` |
| `/api/categories/{id}/skus` | `top` | 1–100 | `20` |
| `/api/sales/trend` | `granularidad` | `mes` · `semana` | `mes` |
| `/api/sales/trend` | `categoria` | id de categoría | — |
