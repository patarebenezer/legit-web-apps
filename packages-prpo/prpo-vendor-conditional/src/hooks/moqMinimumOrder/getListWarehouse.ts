import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'

const useGetListWarehouse = () => {
  const data = useQuery<any>(
    ['warehouse-list'],
    async () => {
      const filter = {
        // paged: false
      }
      const { data: axiosData } = await services.listWarehouse(filter)
      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListWarehouse
