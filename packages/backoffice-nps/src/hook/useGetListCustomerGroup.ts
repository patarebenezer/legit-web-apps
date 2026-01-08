import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCustomerGroup = () => {
  const data = useQuery(['NPS-customer-group-dropdown'], async () => {
    return await services.NPSOnrequestListCustomerGroup()
  })
  return data
}

export default useGetListCustomerGroup
