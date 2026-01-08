import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service/index'
// import { IApiResponseMDItem } from '../../types'

const useGetListPrReq = () => {
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const data = useQuery<any>(
    ['list-PrReq'],
    async () => {
      const filter = {
        // paged: true,
        // PageNumber: 1,
        // PageSize: 200,
        // QuerySearch: param
      }

      const { data: axiosData } = await services.prReqGetList(filter, userData.user_whse.default_site_code)
      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListPrReq
