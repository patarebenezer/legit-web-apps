import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCustomerGroup = () => {
  const data = useQuery(['customer-group-dropdown'], async () => {
    return await services.voucherOnrequestListCustomerGroup()
  })
  return data
}

export default useGetListCustomerGroup
