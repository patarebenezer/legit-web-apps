import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListPOSVoucher = () => {
  const data = useQuery(
    ['characters-dropdown-pos-voucher'],
    async () => {
      const { data: axiosData } = await services.ARCharactersOnrequestListPOSVoucher()
      return axiosData
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListPOSVoucher
