import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCategoryTicket = () => {
  return useQuery(['category-ticket-dropdown'], async () => {
    const { data } = await services.ticketOnRequestCategoryTicket()
    return data
  })
}

export default useGetListCategoryTicket
