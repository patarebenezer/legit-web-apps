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

      const { data: axiosData } = await services.shortVideoOnrequestListCustomerGroup(filter)
      return axiosData
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListCustomerGroup
