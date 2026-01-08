import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service/index'
// import { IApiResponseMDItem } from '../../types'

const useGetItemPrHead = () => {
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<any>(
    ['prHead-rfq'],
    async () => {
      const filter = {
        site_code: userData.user_whse.default_site_code,
        user_id: userData.user_id,
        user_name: userData.user_name,
        user_role: userData.user_role
        // paged: true,
        // PageNumber: 1,
        // PageSize: 200
        // QuerySearch: param
      }

      const { data: axiosData } = await services.rfqPrHeadList(userData.user_whse.default_site_code, filter)
      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetItemPrHead
