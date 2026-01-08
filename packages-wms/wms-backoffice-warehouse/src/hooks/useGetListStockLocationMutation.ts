import * as services from 'src/service'
import { useMutation } from '@tanstack/react-query'

/* Type Imports */
import type { IApiStockListResponse } from 'src/types'

type TParams = {
  search: string
}

const useGetListStockLocationMutation = () => {
  const data = useMutation<IApiStockListResponse, unknown, TParams>(async params => {
    const { data: axiosData } = await services.warehouseOnrequestGetListStockLocation(params)
    return axiosData
  })

  return data
}

export default useGetListStockLocationMutation
