import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service/index'

const useGetListPoHead = (param?: string) => {
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const data = useQuery<any>(
    ['list-PoHead', param],
    async () => {
      const filter = {
        user_id: userData.user_id,
        username: userData.user_name,
        userfullname: userData.user_fullname,
        useremail: userData.user_email,
        user_role: userData.user_role
      }

      const { data: axiosData } = await services.poItemGetListExsisting(filter, userData.user_whse.default_site_code)

      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListPoHead
