import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCustomerGroup = () => {
  const data = useQuery(
    ['customer-group-dropdown'],
    async () => {
      const { data: axiosData } = await services.notificationOnrequestListCustomerGroup()
      return axiosData
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListCustomerGroup
