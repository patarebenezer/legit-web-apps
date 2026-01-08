import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service/index'
import { IListItem } from 'src/types'

const useGetListItem = (itemSearch: string) => {
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<IListItem[]>(
    ['masterdata-item', itemSearch],
    async () => {
      const filter = {
        paged: true,
        PageNumber: 1,
        PageSize: 200,
        QuerySearch: itemSearch
      }

      const { data: axiosData } = await services.masterItem(
        userData.user_whse.default_site_code,
        userData.user_whse.default_whse_code,
        filter
      )
      return axiosData.result.data
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListItem
