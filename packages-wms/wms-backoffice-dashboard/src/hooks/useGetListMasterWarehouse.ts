import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

import type { IApiMasterWarehouseResponse, TParamsGetMasterWarehouse } from 'src/types'

const useGetListMasterWarehouse = (params: TParamsGetMasterWarehouse) => {
  const data = useQuery<IApiMasterWarehouseResponse>(
    ['transfer-request-list-master-warehouse', params],
    async () => {
      const { data: axiosData } = await services.getMasterWarehouse(params)
      return axiosData
    },
    {
      cacheTime: 0,
      refetchOnWindowFocus: false
    }
  )

  return data
}

export default useGetListMasterWarehouse
