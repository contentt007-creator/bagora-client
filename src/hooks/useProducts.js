import { useQuery } from '@tanstack/react-query'
import api from '../utils/api'

export const useProducts = (params = {}) =>
  useQuery({
    queryKey: ['products', params],
    queryFn: async () => {
      const { data } = await api.get('/products', { params })
      return data
    },
    keepPreviousData: true,
  })

export const useFeaturedProducts = () =>
  useQuery({
    queryKey: ['products', 'featured'],
    queryFn: async () => {
      const { data } = await api.get('/products/featured')
      return data
    },
  })

export const useNewArrivals = () =>
  useQuery({
    queryKey: ['products', 'new-arrivals'],
    queryFn: async () => {
      const { data } = await api.get('/products/new-arrivals')
      return data
    },
  })

export const useBestSellers = () =>
  useQuery({
    queryKey: ['products', 'bestsellers'],
    queryFn: async () => {
      const { data } = await api.get('/products/bestsellers')
      return data
    },
  })

export const useProduct = (slug) =>
  useQuery({
    queryKey: ['product', slug],
    queryFn: async () => {
      const { data } = await api.get(`/products/${slug}`)
      return data
    },
    enabled: !!slug,
  })

export const useSearchProducts = (q) =>
  useQuery({
    queryKey: ['search', q],
    queryFn: async () => {
      const { data } = await api.get('/products/search', { params: { q } })
      return data
    },
    enabled: q?.length > 1,
  })

export const useCategories = () =>
  useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data } = await api.get('/categories')
      return data
    },
  })
