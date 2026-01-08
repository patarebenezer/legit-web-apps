import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListPreferences = () => {
  const data = useQuery(
    ['list-preference-item'],
    async () => {
      const filter = {
        preferenceId: null,
        category: '',
        preferenceItem: '',
        search: ''
      }

      const { data: axiosData } = await services.shortVideoOnrequestListPreferences(filter)
      return axiosData
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListPreferences
