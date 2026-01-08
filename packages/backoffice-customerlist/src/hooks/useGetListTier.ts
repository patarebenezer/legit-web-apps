import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListTier = () => {
  const data = useQuery(
    ['customer-list-tier'],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'asc',
        search: '',
        limit: 100,
        pageIndex: 0
      }

      const { data: axiosData } = await services.customerListOnrequestGetTier(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTier
