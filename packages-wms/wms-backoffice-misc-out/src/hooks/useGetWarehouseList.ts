/* Third Party Imports */
import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { TApiGetListStockLocationResponse, TParamsGetListStockLocation } from 'src/types'

const useGetWarehouseList = (params: TParamsGetListStockLocation) => {
  const data = useQuery<TApiGetListStockLocationResponse>(
    ['misc-out-list-stock-location', params],
    async () => {
      const { data: axiosData } = await services.miscOutOnRequestGetListStockLocation(params)
      return axiosData
    },
    {
      enabled: !!params.masterWarehouseId,
      cacheTime: 0
    }
  )

  return data
}

export default useGetWarehouseList
