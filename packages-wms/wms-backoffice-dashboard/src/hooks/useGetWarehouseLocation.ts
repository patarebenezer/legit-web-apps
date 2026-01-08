/* Third Party Imports */
import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { IApiLocationWarehouseResponse, TParamsGetMasterWarehouse } from 'src/types'

const useGetWarehouseLocation = (params: TParamsGetMasterWarehouse) => {
  const data = useQuery<IApiLocationWarehouseResponse>(
    ['list-master-warehouse-inventory-aging', params],
    async () => {
      const { data: axiosData } = await services.getListWarehouseLocation(params)
      return axiosData
    },
    {
      cacheTime: 0,
      refetchOnWindowFocus: false
    }
  )

  return data
}

export default useGetWarehouseLocation
