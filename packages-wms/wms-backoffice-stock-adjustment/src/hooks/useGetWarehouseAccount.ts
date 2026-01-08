import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { IApiMasterWarehouseAccountResponse } from 'src/types'

type IParams = {
  sites?: string
}

const useGetWarehouseAccount = (params: IParams) => {
  const data = useQuery<IApiMasterWarehouseAccountResponse>(
    ['stock-adjustment-warehouse-account', params],
    async () => {
      const { data: axiosData } = await services.getWarehouseAccount(params.sites)
      return axiosData
    },
    { refetchOnWindowFocus: false }
  )

  return data
}

export default useGetWarehouseAccount
