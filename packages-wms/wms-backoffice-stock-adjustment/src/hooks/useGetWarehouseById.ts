import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

import type { TApiMasterWarehouseResponse } from 'src/types'

type TProps = {
  sites: string
  search: string
}

const useGetWarehouseById = (params: TProps) => {
  const { sites, search } = params
  const data = useQuery<TApiMasterWarehouseResponse>(
    ['monthly-stock-adjustment-master-warehouse-byid', sites, search],
    async () => {
      const params = {
        sites,
        search,
        inventoryAdjustmentType: 'MONTHLY'
      }
      const { data: axiosData } = await services.getListWarehouseByCustomId(params)
      return axiosData
    },
    {
      refetchOnWindowFocus: false,
      cacheTime: 0
    }
  )

  return data
}

export default useGetWarehouseById
