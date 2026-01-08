import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiMasterWarehouseResponse } from '../types'

const useGetListMasterWarehouse = () => {
  const data = useQuery<IApiMasterWarehouseResponse>(
    ['transfer-request-list-master-warehouse'],
    async () => {
      const { data: axiosData } = await services.getMasterWarehouse()
      return axiosData
    },
    { refetchOnWindowFocus: false }
  )

  return data
}

export default useGetListMasterWarehouse
