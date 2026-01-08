import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDropdownContentNotification = () => {
  const data = useQuery(['general-survey-dropdown-content-notification'], () => {
    return services.GeneralSurveyOnrequestListContentNotification()
  })
  return data
}

export default useGetDropdownContentNotification
