import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListBrand = () => {
  const data = useQuery(
    ['list-brand'],
    async () => {
      const filter = {
        group: '',
        status: 'active',
        search: ''
      }

      const { data: axiosData } = await services.outletV2OnrequestListBrand(filter)
      return axiosData
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListBrand
