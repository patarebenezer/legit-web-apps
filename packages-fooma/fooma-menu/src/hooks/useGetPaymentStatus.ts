import { useQuery } from '@tanstack/react-query'
import { IPayloadPaymentStatus } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useGetPaymentStatus = (props: IPayloadPaymentStatus) => {
  const data: any = useQuery(
    ['get-payment-status'],
    () => {
      return services.paymentStatus(props)
    },
    { enabled: props.transID !== '' }
  )

  return data
}

export default useGetPaymentStatus
