/* Third Party Imports */
import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { IApiWarehouseListResponse, TParamsGetListWarehouse } from 'src/types'

const useGetListWarehouse = (params: TParamsGetListWarehouse) => {
  const data = useQuery<IApiWarehouseListResponse>(
    ['inventory-balance-list-warehouse', params],
    async () => {
      const { data: axiosData } = await services.inventoryBalanceOnRequestGetListWarehouse(params)
      return axiosData
    },
    {
      cacheTime: 0
    }
  )

  return data
}

export default useGetListWarehouse
