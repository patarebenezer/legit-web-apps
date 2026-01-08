import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiSiteResponse } from '../types'

const useGetListSite = (sitesCode: string) => {
  const data = useQuery<IApiSiteResponse>(['warehouse-list-site', sitesCode ? sitesCode : 'empty'], async () => {
    const { data: axiosData } = await services.warehouseOnrequestGetListSite(sitesCode)
    return axiosData
  })

  return data
}

export default useGetListSite
