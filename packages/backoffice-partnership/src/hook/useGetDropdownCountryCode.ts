import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDropdownCountryCode = () => {
  const data = useQuery(['partnership-dropdown-country-code'], () => {
    return services.partnershipOnrequestGetDropdownCountryCode()
  })
  return data
}

export default useGetDropdownCountryCode
