import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service/index'
import { IApiResponseListItem } from 'src/types'

interface IProps {
  vendor_code: string
}

const useGetListItem = ({ vendor_code }: IProps) => {
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<IApiResponseListItem>(
    ['item-list', vendor_code],
    async () => {
      const filter = {
        site_code: userData.user_whse.default_site_code,
        vendor_code
      }
      if (vendor_code === '') {
        return null
      } else {
        const { data: axiosData } = await services.itemGuaranteeGetItem(filter)
        return axiosData.result
      }
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListItem
