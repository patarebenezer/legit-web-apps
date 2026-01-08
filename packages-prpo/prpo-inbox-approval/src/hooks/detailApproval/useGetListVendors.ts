import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service/index'
// import { IApiResponseMDItem } from '../../types'

const useGetListTable = (param?: string, req_num?: number, req_line?: number) => {
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<any>(
    ['masterdata-vendor', param, req_num, req_line],
    async () => {
      const filter = {
        // paged: true,
        // PageNumber: 1,
        // PageSize: 200,
        // QuerySearch: param,
        req_num: req_num,
        req_line: req_line
      }

      const { data: axiosData } = await services.mdVendorGetList(filter, userData.user_whse.default_site_code, param)

      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
