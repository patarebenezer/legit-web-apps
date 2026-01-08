import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListMealTime = () => {
  const data = useQuery(['list-widget-meal-time'], () => {
    return services.widgetOnrequestListMealTime()
  })
  return data
}

export default useGetListMealTime
