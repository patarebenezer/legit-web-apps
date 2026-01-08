import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useRefundCheck = () => {
  const data = useMutation(async (payload: { qrString: string }) => {
    return await services.tokenOnRefundCheck(payload)
  })
  return data
}

export default useRefundCheck
