import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDropdownReward = () => {
  const data = useQuery(['partnership-dropdown-content'], () => {
    const userId = '1'
    const eventId = '1'
    return services.presaleOnrequestFindPresaleReward({ userId, eventId })
  })
  return data
}

export default useGetDropdownReward
