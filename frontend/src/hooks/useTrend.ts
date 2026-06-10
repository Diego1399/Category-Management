import { useQuery } from '@tanstack/react-query'
import api from '../api/client'

export interface TrendPoint {
  periodo: string
  ventas: number
  unidades: number
}

export function useTrend(granularidad: 'mes' | 'semana' = 'mes', categoria?: string) {
  return useQuery<{ granularidad: string; serie: TrendPoint[] }>({
    queryKey: ['trend', granularidad, categoria],
    queryFn: async () => {
      const { data } = await api.get('/sales/trend', {
        params: { granularidad, categoria },
      })
      return data
    },
  })
}
