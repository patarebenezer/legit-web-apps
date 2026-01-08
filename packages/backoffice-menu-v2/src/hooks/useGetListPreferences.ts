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
        search: ''
      }

      const data = await services.productOnrequestListPreferences(filter)
      return data
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListPreferences
