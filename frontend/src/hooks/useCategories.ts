import { useQuery } from '@tanstack/react-query'
import api from '../api/client'

export interface CategoriaItem {
  id: string
  nombre: string
  ventas_total: number
  unidades_total: number
  participacion_pct: number
  num_skus: number
}

export function useCategories(sortBy = 'ventas', order: 'asc' | 'desc' = 'desc') {
  return useQuery<{ categorias: CategoriaItem[] }>({
    queryKey: ['categories', sortBy, order],
    queryFn: async () => {
      const { data } = await api.get('/categories', {
        params: { sort_by: sortBy, order },
      })
      return data
    },
  })
}

export function useCategorySkus(categoriaId: string, top = 20, sortBy = 'ventas') {
  return useQuery({
    queryKey: ['category-skus', categoriaId, top, sortBy],
    queryFn: async () => {
      const { data } = await api.get(`/categories/${categoriaId}/skus`, {
        params: { top, sort_by: sortBy },
      })
      return data
    },
    enabled: !!categoriaId,
  })
}
