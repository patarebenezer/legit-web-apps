import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetWidgetPreferences = () => {
  const data = useQuery(
    ['list-preference-item'],
    async () => {
      const filter = {
        preferenceId: null,
        category: '',
        preferenceItem: '',
        search: ''
      }

      const { data: axiosData } = await services.widgetOnrequestListWidgetPreferences(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetWidgetPreferences
