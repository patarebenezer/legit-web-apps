import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service'

const useWarehouseListItem = () => {
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<any>(
    ['warehouse-list'],
    async () => {
      const filter = {
        paged: false
      }

      const { data: axiosData } = await services.mdWarehouseGetListBySite(filter, userData.user_whse.default_site_code)
      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useWarehouseListItem
