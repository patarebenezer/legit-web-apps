import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDropdownContentNotification = () => {
  const data = useQuery(['voucher-dropdown-content-notification'], () => {
    return services.voucherOnrequestListContentNotification()
  })
  return data
}

export default useGetDropdownContentNotification
