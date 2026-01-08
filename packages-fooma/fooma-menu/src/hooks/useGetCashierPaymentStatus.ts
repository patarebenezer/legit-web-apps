import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useGetCashierPaymentStatus = (transId: string, isEnabled: boolean) => {
  return useQuery(
    ['cashier-payment-status'],
    () => {
      return services.getCashierPaymentStatus(transId)
    },
    { refetchInterval: 5 * 1000, enabled: isEnabled }
  )
}

export default useGetCashierPaymentStatus
