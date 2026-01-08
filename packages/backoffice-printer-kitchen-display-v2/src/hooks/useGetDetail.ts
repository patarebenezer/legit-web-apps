import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDetail = (id: string) => {
  const payload = id
  const { data, refetch, remove } = useQuery(
    ['detail-printer-kitchen-display'],
    () => {
      return services.onRequestGetDetail(payload)
    },
    {
      refetchOnWindowFocus: false,
      enabled: false
    }
  )
  return { data, refetch, remove }
}

export default useGetDetail
