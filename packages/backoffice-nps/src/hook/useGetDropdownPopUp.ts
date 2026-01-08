import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDropdownPopUp = () => {
  const data = useQuery(['general-survey-dropdown-pop-up'], () => {
    return services.GeneralSurveyOnrequestListPopUp()
  })
  return data
}

export default useGetDropdownPopUp
