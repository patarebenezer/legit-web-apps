import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useGetOnlinePaymentStatus = (transId: string) => {
  return useQuery(
    ['online-payment-status'],
    () => {
      return services.getOnlinePaymentStatus(transId)
    },
    { refetchInterval: 5 * 1000, retry: false }
  )
}

export default useGetOnlinePaymentStatus
