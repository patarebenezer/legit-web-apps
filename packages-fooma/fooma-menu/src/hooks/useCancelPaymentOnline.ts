import { useMutation } from '@tanstack/react-query'
import { IPayloadCancelPayment } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */

const useCancelPaymentOnline = () => {
  const data = useMutation(['post-cancel-payment-online'], (payload: IPayloadCancelPayment) => {
    return services.cancelPaymentOnline(payload)
  })
  return data
}

export default useCancelPaymentOnline
