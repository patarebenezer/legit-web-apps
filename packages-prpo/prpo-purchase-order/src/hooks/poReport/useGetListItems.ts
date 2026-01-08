import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service/index'
// import { IApiResponseMDItem } from '../../types'

const useGetListItems = (param?: string, whse_code?: any) => {
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const data = useQuery<any>(
    ['masterdata-item', param, whse_code],
    async () => {
      const filter = {
        paged: true,
        PageNumber: 1,
        PageSize: 200,
        QuerySearch: param
      }

      const { data: axiosData } = await services.mdItemGetList(filter, userData.user_whse.default_site_code, whse_code)
      return axiosData.result.data
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListItems
