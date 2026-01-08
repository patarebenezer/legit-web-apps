import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetMutationSalesReturn = () => {
  const data = useMutation(async (salesOrderId: string) => {
    const response = await services.getDetailSalesReturn(salesOrderId)
    if (!response) return Promise.reject('Error Processing Sales Order Out')
    return response
  })
  return data
}

export default useGetMutationSalesReturn
