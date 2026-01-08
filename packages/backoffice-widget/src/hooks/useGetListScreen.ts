import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListScreen = () => {
  const data = useQuery(
    ['screen-dropdown'],
    () => {
      return services.widgetOnrequestListWidgetScreen()
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListScreen
