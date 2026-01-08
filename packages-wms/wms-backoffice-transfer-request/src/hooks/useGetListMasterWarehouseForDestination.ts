import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

import type { IApiMasterWarehouseResponse, TParamsGetListMasterWarehouseForDestination } from 'src/types'

const useGetListMasterWarehouseForDestination = (params: TParamsGetListMasterWarehouseForDestination) => {
  const data = useQuery<IApiMasterWarehouseResponse>(
    ['transfer-request-list-master-warehouse', params],
    async () => {
      const { data: axiosData } = await services.transferRequestOnrequestGetListMasterWarehouseForDestination(params)
      return axiosData
    },
    {
      refetchOnWindowFocus: false,
      cacheTime: 0
    }
  )

  return data
}

export default useGetListMasterWarehouseForDestination
