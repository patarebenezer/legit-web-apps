/* Third Party Imports */
import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

import type { TApiGetListWarehouseResponse, TParamsGetListWarehouse } from 'src/types'

const useGetListWarehouse = (params: TParamsGetListWarehouse) => {
  const data = useQuery<TApiGetListWarehouseResponse>(
    ['misc-out-list-warehouse', params],
    async () => {
      const response = await services.miscOutOnRequestGetListWarehouse(params)
      if (!response) return Promise.reject('Error While Getting Warehouses')
      return response.data
    },
    {
      cacheTime: 0
    }
  )

  return data
}

export default useGetListWarehouse
