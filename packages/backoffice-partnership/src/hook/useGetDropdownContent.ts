import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDropdownContent = () => {
  const data = useQuery(['partnership-dropdown-content'], () => {
    return services.partnershipOnrequestGetDropdownContent()
  })
  return data
}

export default useGetDropdownContent
