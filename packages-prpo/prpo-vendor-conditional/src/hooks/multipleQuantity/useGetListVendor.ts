import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service/index'
import { IListVendor } from 'src/types'

const useGetListVendor = () => {
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<IListVendor[]>(
    ['masterdata-vendor'],
    async () => {
      const filter = {
        paged: false
      }

      const { data: axiosData } = await services.masterVendor(userData.user_whse.default_site_code, filter)
      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListVendor
