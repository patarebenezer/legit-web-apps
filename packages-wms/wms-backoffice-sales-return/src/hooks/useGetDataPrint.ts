import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

type TParams = {
  salesOrderReturnInventoryId: string
}

const useGetDataPrint = () => {
  const data = useMutation(async (params: TParams) => {
    const response = await services.getDataPrintSales(params.salesOrderReturnInventoryId)
    if (!response) return Promise.reject('Error get Data')
    return response
  })

  return data
}

export default useGetDataPrint
