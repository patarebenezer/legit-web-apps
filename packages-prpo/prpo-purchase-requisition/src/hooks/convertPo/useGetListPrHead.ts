import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service/index'

const useGetListPrHead = () => {
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const data = useQuery<any>(
    ['list-PrHead'],
    async () => {
      const filter = {
        // paged: false,
        // PageNumber: 1,
        // PageSize: 200
        // QuerySearch: param
        site_code: userData.user_whse.default_site_code,
        user_id: userData.user_id,
        user_name: userData.user_name,
        user_role: userData.user_role
      }

      const { data: axiosData } = await services.prReqApprovedGetList(filter, userData.user_whse.default_site_code)

      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListPrHead
