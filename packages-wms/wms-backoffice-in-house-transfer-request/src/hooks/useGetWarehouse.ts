/* Third Party Imports */
import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { IApiMasterWarehouseResponse, TParamsGetWarehouse } from 'src/types'

const useGetWarehouse = (params: TParamsGetWarehouse) => {
  const data = useQuery<IApiMasterWarehouseResponse>(
    ['inhouse-transfer-request-list-master-warehouse', params],
    async () => {
      const { data: axiosData } = await services.getWarehouse(params)
      return axiosData
    },
    {
      cacheTime: 0,
      refetchOnWindowFocus: false
    }
  )

  return data
}

export default useGetWarehouse
