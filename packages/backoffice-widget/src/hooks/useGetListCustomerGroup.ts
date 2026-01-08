import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCustomerGroup = () => {
  const data = useQuery(
    ['customer-group-dropdown'],
    async () => {
      const filter = {
        limit: 100,
        orderBy: 'createdAt',
        pageIndex: 0,
        search: '',
        sortBy: 'asc'
      }

      const { data: axiosData } = await services.coinsOnrequestListCustomerGroup(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListCustomerGroup
