import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDropdownContent = () => {
  const data = useQuery(['widget-dropdown-content'], () => {
    return services.customerGroupOnrequestGetDropdownContent()
  })
  return data
}

export default useGetDropdownContent
