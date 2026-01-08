import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiManagementCenterResponse } from '../types'

const useGetListManagementCenter = (managementCode: string) => {
  const data = useQuery<IApiManagementCenterResponse>(
    ['warehouse-list-management-center', managementCode ? managementCode : 'empty'],
    async () => {
      const { data: axiosData } = await services.warehouseOnrequestGetListManagementCenter(managementCode)
      return axiosData
    }
  )

  return data
}

export default useGetListManagementCenter
