import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiLocationWarehouseResponse } from '../types'

const useGetWarehouseLocation = (param: string) => {
  const data = useQuery<IApiLocationWarehouseResponse>(
    ['list-master-warehouse-origin-transfer-report', param],
    async () => {
      const { data: axiosData } = await services.getListWarehouseLocation(param)
      return axiosData
    },
    { refetchOnWindowFocus: false }
  )

  return data
}

export default useGetWarehouseLocation
