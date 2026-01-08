import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDropdownContentNotification = () => {
  const data = useQuery(['mission-dropdown-content-notification'], () => {
    return services.missionOnrequestListContentNotification()
  })
  return data
}

export default useGetDropdownContentNotification
