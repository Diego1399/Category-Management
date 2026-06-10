import { useState } from 'react'
import { CategoryTable } from '../components/ui/CategoryTable'
import { useCategories } from '../hooks/useCategories'

export function Categories() {
  const [sortBy, setSortBy] = useState('ventas')
  const { data, isLoading } = useCategories(sortBy)

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Categorías</h1>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-700"
        >
          <option value="ventas">Ordenar por ventas</option>
          <option value="unidades">Ordenar por unidades</option>
          <option value="skus">Ordenar por SKUs</option>
        </select>
      </div>

      {isLoading ? (
        <p className="text-gray-400">Cargando...</p>
      ) : data ? (
        <CategoryTable data={data.categorias} />
      ) : null}
    </div>
  )
}
