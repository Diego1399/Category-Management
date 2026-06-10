import { useQuery } from '@tanstack/react-query'
import api from '../api/client'

export interface SummaryData {
  total_ventas: number
  total_unidades: number
  num_categorias: number
  num_skus: number
  periodo: { inicio: string; fin: string }
}

export function useSummary(fechaInicio?: string, fechaFin?: string) {
  return useQuery<SummaryData>({
    queryKey: ['summary', fechaInicio, fechaFin],
    queryFn: async () => {
      const { data } = await api.get('/summary', {
        params: { fecha_inicio: fechaInicio, fecha_fin: fechaFin },
      })
      return data
    },
  })
}
