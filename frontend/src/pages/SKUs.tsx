import { useState } from 'react'
import { useCategories, useCategorySkus } from '../hooks/useCategories'

export function SKUs() {
  const [selectedCategory, setSelectedCategory] = useState('')
  const { data: categories } = useCategories()
  const { data: skuData, isLoading } = useCategorySkus(selectedCategory)

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-semibold text-gray-900">SKUs</h1>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-700"
        >
          <option value="">Seleccionar categoría</option>
          {categories?.categorias.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>
      </div>

      {!selectedCategory && (
        <p className="text-gray-400">Selecciona una categoría para ver sus SKUs.</p>
      )}

      {isLoading && <p className="text-gray-400">Cargando...</p>}

      {skuData && (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left text-gray-500">
              <tr>
                <th className="px-4 py-3 font-medium">SKU</th>
                <th className="px-4 py-3 font-medium">Producto</th>
                <th className="px-4 py-3 text-right font-medium">Ventas</th>
                <th className="px-4 py-3 text-right font-medium">Unidades</th>
                <th className="px-4 py-3 text-right font-medium">Precio prom.</th>
                <th className="px-4 py-3 text-right font-medium">Part. categoría</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {skuData.skus.map((sku: any) => (
                <tr key={sku.sku} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-xs text-gray-500">{sku.sku}</td>
                  <td className="px-4 py-3 font-medium text-gray-900">{sku.producto}</td>
                  <td className="px-4 py-3 text-right text-gray-700">
                    ${sku.ventas_total.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-700">
                    {sku.unidades_total.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-700">
                    ${sku.precio_promedio.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-700">
                    {sku.participacion_categoria_pct}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
