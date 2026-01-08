import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListEvent = () => {
  const data = useQuery(
    ['event-dropdown'],
    () => {
      return services.widgetOnrequestListEvent()
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListEvent
