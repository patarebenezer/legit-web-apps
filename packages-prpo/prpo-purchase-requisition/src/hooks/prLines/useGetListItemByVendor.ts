import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service/index'
import { IListItem } from 'src/types'

interface IProps {
  vendorCode: string
}
const useGetListItemByVendor = (props: IProps) => {
  const { vendorCode } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<IListItem[]>(
    ['masterdata-itembyvendor', vendorCode],
    async () => {
      const filter = {
        site_code: userData.user_whse.default_site_code,
        vendor_code: vendorCode,
        whse_code: userData.user_whse.default_whse_code
      }

      if (vendorCode === '') {
        return null
      } else {
        const { data: axiosData } = await services.masterItemByVendorRank(filter)
        return axiosData.result
      }
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListItemByVendor
