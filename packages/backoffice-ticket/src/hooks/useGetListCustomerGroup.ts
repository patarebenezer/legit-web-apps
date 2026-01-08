import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCustomerGroup = () => {
  const data = useQuery(['customer-group-dropdown-ticket'], async () => {
    return await services.ticketOnrequestListCustomerGroup()
  })
  return data
}

export default useGetListCustomerGroup
