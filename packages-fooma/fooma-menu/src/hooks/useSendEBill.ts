import { useMutation } from '@tanstack/react-query'
import { IPayloadSendEBill } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */

const useSendEBill = () => {
  const data = useMutation(['post-send-e-bill'], (payload: IPayloadSendEBill) => {
    return services.sendEBill(payload)
  })
  return data
}

export default useSendEBill
