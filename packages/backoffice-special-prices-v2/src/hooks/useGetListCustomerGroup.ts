import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCustomerGroup = () => {
  const data = useQuery(
    ['list-customer-group'],
    () => {
      return services.onRequestListCustomerGroup()
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListCustomerGroup
