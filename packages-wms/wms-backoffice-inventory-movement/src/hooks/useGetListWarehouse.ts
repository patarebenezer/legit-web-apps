import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiWarehouseListResponse, TParamsGetListWarehouse } from 'src/types'

const useGetListWarehouse = (params: TParamsGetListWarehouse) => {
  const data = useQuery<IApiWarehouseListResponse>(['inventory-movement-list-warehouse', params], async () => {
    const { data: axiosData } = await services.inventoryMovementOnRequestGetListWarehouse(params)
    return axiosData
  })

  return data
}

export default useGetListWarehouse
