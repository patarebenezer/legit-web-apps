/* Third Party Imports */
import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { IApiGetListMasterWarehouseIdResponse, TParamsGetListMasterWarehouseIds } from 'src/types'

const useGetListMasterWarehouseIds = (params: TParamsGetListMasterWarehouseIds) => {
  const data = useQuery<IApiGetListMasterWarehouseIdResponse>(
    ['sales-order-master-warehouse-ids', params],
    async () => {
      const { data: axiosData } = await services.getListMasterWarehouseIds(params)
      return axiosData
    },
    {
      cacheTime: 0
    }
  )
  return data
}

export default useGetListMasterWarehouseIds
