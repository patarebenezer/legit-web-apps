import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListOutlet = () => {
  const data = useQuery(
    [],
    async () => {
      const filter = {
        pageSize: 1000,
        pageIndex: 0,
        search: '',
        isActive: true
      }

      const { data: axiosData } = await services.onListOutlet(filter)
      return axiosData
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListOutlet
