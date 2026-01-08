import { useMutation } from '@tanstack/react-query'
import { IPayloadOrderPayment } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */

const useOrderPayment = () => {
  const data = useMutation(['post-order-payment'], (payload: IPayloadOrderPayment) => {
    return services.orderPayment(payload)
  })
  return data
}

export default useOrderPayment
