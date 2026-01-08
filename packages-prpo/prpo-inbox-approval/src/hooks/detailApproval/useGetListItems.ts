import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
// import { IApiResponseMDItem } from '../../types'

const useGetListTable = (param?: string, paramUrl?: any) => {
  const data = useQuery<any>(
    ['masterdata-itemsoum', param, paramUrl],
    async () => {
      const filter = {
        paged: true,
        PageNumber: 1,
        PageSize: 200,
        QuerySearch: param
      }

      const { data: axiosData } = await services.mdItemGetList(filter, paramUrl)
      return axiosData.result.data
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
