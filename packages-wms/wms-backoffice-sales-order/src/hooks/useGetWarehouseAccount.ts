import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiMasterWarehouseAccountResponse } from '../types'

const useGetWarehouseAccount = () => {
  const data = useQuery<IApiMasterWarehouseAccountResponse>(
    ['stock-adjustment-warehouse-account'],
    async () => {
      const { data: axiosData } = await services.getWarehouseAccount()
      return axiosData
    },
    { refetchOnWindowFocus: false }
  )

  return data
}

export default useGetWarehouseAccount
