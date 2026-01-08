import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListVariantCategory = () => {
  const payload = {
    pageSize: 500,
    pageIndex: 0,
    search: '',
    isActive: true
  }
  const data = useQuery(
    ['list-variant-category'],
    () => {
      return services.onRequestListVariantCategory(payload)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListVariantCategory
