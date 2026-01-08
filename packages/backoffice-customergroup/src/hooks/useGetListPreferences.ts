import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListPreferences = () => {
  const data = useQuery(
    ['list-preferences'],
    async () => {
      const filter = {
        preferenceId: null,
        category: '',
        preferenceItem: '',
        search: '',
        limit: 10,
        page: 0
      }

      const { data: axiosData } = await services.customerGroupOnrequestListPreferences(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListPreferences
