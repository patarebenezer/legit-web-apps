import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { IApiMasterWarehouseResponse, IPropsGetListWarehouses } from 'src/types'

const useGetListMasterWarehouseForOrigin = (params: IPropsGetListWarehouses) => {
  const data = useQuery<IApiMasterWarehouseResponse>(
    ['transfer-request-list-master-warehouse-origin', params],
    async () => {
      const { data: axiosData } = await services.transferRequestOnrequestGetListMasterWarehouseForOrigin(params)
      return axiosData
    },
    { refetchOnWindowFocus: false }
  )

  return data
}

export default useGetListMasterWarehouseForOrigin
