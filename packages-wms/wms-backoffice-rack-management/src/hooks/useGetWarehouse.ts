/* Third Party Imports */
import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { IApiLocationWarehouseResponse, TParamsGetListWarehouse } from 'src/types'

const useGetWarehouseLocation = (params: TParamsGetListWarehouse) => {
  const data = useQuery<IApiLocationWarehouseResponse>(
    ['list-master-warehouse-rack-management', params],
    async () => {
      const { data: axiosData } = await services.getListWarehouse(params)
      return axiosData
    },
    {
      cacheTime: 0
    }
  )

  return data
}

export default useGetWarehouseLocation
