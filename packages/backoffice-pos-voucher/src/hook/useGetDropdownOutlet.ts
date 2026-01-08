import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDropdownOutlet = () => {
  const data = useQuery(['pos-voucher-dropdown-outlet'], () => {
    return services.posVoucherOnrequestGetDropdownContent()
  })
  return data
}

export default useGetDropdownOutlet
