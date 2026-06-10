import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import type { CategoriaItem } from '../../hooks/useCategories'

const COLORS = ['#6366f1', '#8b5cf6', '#a78bfa', '#c4b5fd', '#ddd6fe', '#ede9fe', '#f5f3ff']

interface SharePieChartProps {
  data: CategoriaItem[]
}

export function SharePieChart({ data }: SharePieChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          dataKey="ventas_total"
          nameKey="nombre"
          cx="50%"
          cy="50%"
          outerRadius={110}
          label={({ nombre, participacion_pct }) => `${nombre} ${participacion_pct}%`}
          labelLine={false}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, 'Ventas']} />
      </PieChart>
    </ResponsiveContainer>
  )
}
