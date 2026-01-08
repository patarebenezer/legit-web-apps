import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetlistBrand = () => {
  const data = useQuery(
    ['brand-dropdown'],
    async () => {
      const filter = {
        group: '',
        status: '',
        search: ''
      }
      const { data: axiosData } = await services.voucherOnRequestListBrand(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetlistBrand
