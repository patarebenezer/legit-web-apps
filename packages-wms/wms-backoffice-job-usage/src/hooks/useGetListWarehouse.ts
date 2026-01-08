import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiWarehouseListResponse, TParamsGetListWarehouse } from 'src/types'

const useGetListWarehouse = (params: TParamsGetListWarehouse) => {
  const data = useQuery<IApiWarehouseListResponse>(
    ['job-usage-list-warehouse', params],
    async () => {
      const response = await services.jobUsageOnRequestGetListWarehouse(params)
      if (!response) return Promise.reject('Error while getting warehouse list')
      return response.data
    },
    {
      cacheTime: 0
    }
  )

  return data
}

export default useGetListWarehouse
