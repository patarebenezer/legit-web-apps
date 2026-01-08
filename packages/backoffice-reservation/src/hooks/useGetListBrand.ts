import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListBrand = () => {
  const data = useQuery(
    ['reservation-list-brands'],
    async () => {
      const filter = {
        group: '',
        status: '',
        search: ''
      }

      const { data: axiosData } = await services.reservationOnrequestListBrand(filter)
      return axiosData
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListBrand
