import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListVariant = () => {
  const data = useQuery(
    [],
    async () => {
      const filter = {
        pageSize: 100,
        pageIndex: 0,
        search: '',
        isActive: true
      }

      const { data: axiosData } = await services.vcOnGetListVariant(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListVariant
