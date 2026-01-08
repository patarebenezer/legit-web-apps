import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

/* Type Imports */
import type { IApiLocationWarehouseResponse, TParamsGetListWarehouse } from 'src/types'

const useGetWarehouseLocation = (params: TParamsGetListWarehouse) => {
  const data = useQuery<IApiLocationWarehouseResponse>(
    ['list-master-warehouse-origin-transfer-report', params],
    async () => {
      const { data: axiosData } = await services.getListWarehouseLocation(params)
      return axiosData
    },
    { refetchOnWindowFocus: false }
  )

  return data
}

export default useGetWarehouseLocation
