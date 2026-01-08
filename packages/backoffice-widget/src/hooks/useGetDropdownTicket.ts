import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDropdownTicket = () => {
  const data = useQuery(['widget-dropdown-ticket'], () => {
    return services.widgetOnrequestGetDropdownTicket()
  })
  return data
}

export default useGetDropdownTicket
