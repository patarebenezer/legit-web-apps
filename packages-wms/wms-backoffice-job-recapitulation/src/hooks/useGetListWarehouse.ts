import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiWarehouseListResponse, TParamsGetListWarehouse } from 'src/types'

const useGetListWarehouse = (params: TParamsGetListWarehouse) => {
  const data = useQuery<IApiWarehouseListResponse>(
    ['job-recapitulation-list-warehouse', params],
    async () => {
      const { data: axiosData } = await services.jobRecapitulationOnRequestGetListWarehouse(params)
      return axiosData
    },
    {
      cacheTime: 0
    }
  )

  return data
}

export default useGetListWarehouse
