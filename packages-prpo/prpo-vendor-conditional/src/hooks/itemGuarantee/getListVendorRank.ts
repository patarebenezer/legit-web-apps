import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import { useAppSelector } from 'prpo/src/hooks/useStore'

interface IProps {
  whse_code: string
}
const useGetListVendorRank = ({ whse_code }: IProps) => {
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<any>(
    ['vendorrank-list', whse_code],
    async () => {
      const filter = {
        whse_code: whse_code,
        site_code: userData.user_whse.default_site_code
      }

      if (whse_code === '') {
        return null
      } else {
        const { data: axiosData } = await services.listVendorRank(filter)
        return axiosData.result
      }
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListVendorRank
