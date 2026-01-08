import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDetailSpecialPrice = (id: string) => {
  const payload = id
  const data = useQuery(
    ['detail-special-price'],
    () => {
      return services.onRequestDetailSpecialPrice(payload)
    },
    {
      refetchOnWindowFocus: false,
      enabled: false
    }
  )
  return data
}

export default useGetDetailSpecialPrice
