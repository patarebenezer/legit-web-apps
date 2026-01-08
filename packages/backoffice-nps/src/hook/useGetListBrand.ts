import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListBrand = () => {
  const data = useQuery(
    ['NPS-list-brands'],
    async () => {
      const filter = {
        group: '',
        status: '',
        search: ''
      }

      const { data: axiosData } = await services.NPSOnrequestListBrand(filter)
      return axiosData
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListBrand
