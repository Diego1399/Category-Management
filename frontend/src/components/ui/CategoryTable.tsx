import type { CategoriaItem } from '../../hooks/useCategories'

interface CategoryTableProps {
  data: CategoriaItem[]
  onSelect?: (id: string) => void
}

export function CategoryTable({ data, onSelect }: CategoryTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-left text-gray-500">
          <tr>
            <th className="px-4 py-3 font-medium">Categoría</th>
            <th className="px-4 py-3 text-right font-medium">Ventas</th>
            <th className="px-4 py-3 text-right font-medium">Unidades</th>
            <th className="px-4 py-3 text-right font-medium">Participación</th>
            <th className="px-4 py-3 text-right font-medium">SKUs</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {data.map((row) => (
            <tr
              key={row.id}
              className="cursor-pointer hover:bg-gray-50"
              onClick={() => onSelect?.(row.id)}
            >
              <td className="px-4 py-3 font-medium text-gray-900">{row.nombre}</td>
              <td className="px-4 py-3 text-right text-gray-700">
                ${row.ventas_total.toLocaleString()}
              </td>
              <td className="px-4 py-3 text-right text-gray-700">
                {row.unidades_total.toLocaleString()}
              </td>
              <td className="px-4 py-3 text-right text-gray-700">{row.participacion_pct}%</td>
              <td className="px-4 py-3 text-right text-gray-700">{row.num_skus}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
