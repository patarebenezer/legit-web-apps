import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListType = () => {
  const data = useQuery(
    ['brand-list-group'],
    () => {
      return services.widgetOnrequestListWidgetType()
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListType
