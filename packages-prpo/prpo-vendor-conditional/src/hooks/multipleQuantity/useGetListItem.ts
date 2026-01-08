import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service/index'
import { IListItem } from 'src/types'

interface IProps {
  itemSearch: string
  vendorCode: string
}
const useGetListItem = (props: IProps) => {
  const { itemSearch, vendorCode } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<IListItem[]>(
    ['masterdata-item', itemSearch, vendorCode],
    async () => {
      const filter = {
        paged: true,
        PageNumber: 1,
        PageSize: 200,
        QuerySearch: itemSearch
      }

      if (vendorCode === '') {
        return null
      } else {
        const { data: axiosData } = await services.masterItemByVendor(
          userData.user_whse.default_site_code,
          vendorCode,
          filter
        )
        return axiosData.result.data
      }
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListItem
