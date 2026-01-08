import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const usePutCancelTransaction = () => {
  const data = useMutation(async (transferRequestId: string) => {
    return await services.putCancelTransaction(transferRequestId)
  })
  return data
}

export default usePutCancelTransaction
