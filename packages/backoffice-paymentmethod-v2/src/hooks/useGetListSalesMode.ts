import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListSalesMode = () => {
  const data = useQuery(
    ['list-salesmode'],
    async () => {
      const filter = {
        pageSize: 100,
        pageIndex: 0,
        search: '',
        isActive: true
      }

      const { data: axiosData } = await services.onGetListSalesMode(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListSalesMode
