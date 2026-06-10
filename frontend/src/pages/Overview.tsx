import { SalesBarChart } from '../components/charts/SalesBarChart'
import { SharePieChart } from '../components/charts/SharePieChart'
import { TrendLineChart } from '../components/charts/TrendLineChart'
import { KPICard } from '../components/ui/KPICard'
import { useCategories } from '../hooks/useCategories'
import { useSummary } from '../hooks/useSummary'
import { useTrend } from '../hooks/useTrend'

export function Overview() {
  const { data: summary, isLoading: summaryLoading } = useSummary()
  const { data: categories } = useCategories()
  const { data: trend } = useTrend('mes')

  return (
    <div className="space-y-8 p-6">
      <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>

      {summaryLoading ? (
        <p className="text-gray-400">Cargando...</p>
      ) : summary ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <KPICard
            title="Ventas totales"
            value={`$${summary.total_ventas.toLocaleString()}`}
            subtitle={`${summary.periodo.inicio} — ${summary.periodo.fin}`}
          />
          <KPICard title="Unidades" value={summary.total_unidades.toLocaleString()} />
          <KPICard title="Categorías" value={summary.num_categorias} />
          <KPICard title="SKUs" value={summary.num_skus} />
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="mb-4 text-sm font-medium text-gray-700">Ventas por categoría</h2>
          {categories && <SalesBarChart data={categories.categorias} />}
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="mb-4 text-sm font-medium text-gray-700">Participación de mercado</h2>
          {categories && <SharePieChart data={categories.categorias} />}
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="mb-4 text-sm font-medium text-gray-700">Tendencia de ventas (mensual)</h2>
        {trend && <TrendLineChart data={trend.serie} />}
      </div>
    </div>
  )
}
