import { useQuery } from '@tanstack/react-query'
import * as services from '../../service'

const useGetListPrHead = (param?: any) => {
  const data = useQuery<any>(
    ['prHead-list', param],
    async () => {
      const filter = {
        paged: true,
        PageSize: 200,
        PageNumber: 1,
        QuerySearch: param
      }
      const { data: axiosData } = await services.prItemGetListHead(filter)
      return axiosData.result.data
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListPrHead
