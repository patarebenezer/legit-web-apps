/* Third Party Imports */
import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import { IApiLocationWarehouseResponse, TParamsGetListStockLocation } from 'src/types'

const useGetWarehouseLocation = (params: TParamsGetListStockLocation) => {
  const data = useQuery<IApiLocationWarehouseResponse>(
    ['transfer-request-list-master-warehouse-origin', params],
    async () => {
      const { data: axiosData } = await services.getListWarehouseLocation(params)
      return axiosData
    },
    { refetchOnWindowFocus: false }
  )

  return data
}

export default useGetWarehouseLocation
