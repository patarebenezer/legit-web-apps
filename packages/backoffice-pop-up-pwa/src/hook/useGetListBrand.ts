import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListBrand = () => {
  const data = useQuery(
    ['pop-up-pwa-list-brands'],
    async () => {
      const filter = {
        group: '',
        status: '',
        search: ''
      }

      const { data: axiosData } = await services.popUpPWAOnRequestListBrand(filter)
      return axiosData
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListBrand
