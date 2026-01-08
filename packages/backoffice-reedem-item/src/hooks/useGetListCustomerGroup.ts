import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCustomerGroup = () => {
  const data = useQuery(
    ['customer-group-dropdown'],
    async () => {
      const { data: axiosData } = await services.reedemOnrequestListCustomerGroup()
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListCustomerGroup
