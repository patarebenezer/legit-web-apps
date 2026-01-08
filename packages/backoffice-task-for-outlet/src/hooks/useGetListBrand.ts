import { useQuery } from '@tanstack/react-query'
import * as services from '../services/index'

const useGetListBrand = () => {
  const data = useQuery(
    ['task-for-outlet-list-brands'],
    async () => {
      const filter = {
        group: '',
        status: '',
        search: ''
      }

      const { data: axiosData } = await services.taskForOutletOnRequestListBrand(filter)
      return axiosData
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListBrand
