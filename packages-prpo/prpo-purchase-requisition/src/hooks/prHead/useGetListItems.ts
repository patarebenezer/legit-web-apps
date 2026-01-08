import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
// import { IApiResponseMDItem } from '../../types'

const useGetListTable = (param?: string, paramUrl?: any, whse_code?: any) => {
  const data = useQuery<any>(
    ['masterdata-itemsuom', param, paramUrl, whse_code],
    async () => {
      const filter = {
        paged: true,
        PageNumber: 1,
        PageSize: 200,
        QuerySearch: param
      }

      const { data: axiosData } = await services.mdItemsuomGetList(filter, paramUrl, whse_code)
      return axiosData.result.data
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
