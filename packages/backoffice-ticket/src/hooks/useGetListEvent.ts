import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCustomerGroup = () => {
  const data = useQuery(['event-dropdown'], async () => {
    const { data: axiosData } = await services.ticketOnRequestEventList()
    return axiosData
  })
  return data
}

export default useGetListCustomerGroup
