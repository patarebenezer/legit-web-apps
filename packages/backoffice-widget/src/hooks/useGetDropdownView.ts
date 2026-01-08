import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDropdownView = () => {
  const data = useQuery(['widget-dropdown-view'], () => {
    return services.widgetOnrequestGetDropdownView()
  })
  return data
}

export default useGetDropdownView
