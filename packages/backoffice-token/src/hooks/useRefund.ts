import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsRefundSubmit } from '../types'

const useRefund = () => {
  const data = useMutation(async (payload: IPropsRefundSubmit) => {
    return await services.tokenOnRefund(payload)
  })
  return data
}

export default useRefund
