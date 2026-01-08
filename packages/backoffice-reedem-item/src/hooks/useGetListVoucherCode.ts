import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListVoucherCode: any = () => {
  const data = useQuery(
    ['voucher-code-dropdown'],
    async () => {
      const { data: axiosData } = await services.reedemOnrequestVoucherCode()
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListVoucherCode
