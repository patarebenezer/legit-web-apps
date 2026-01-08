import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListEvent = () => {
  const data = useQuery(
    ['event-ar-characters-dropdown'],
    async () => {
      const { data: axiosData } = await services.ARCharactersOnrequestListEvent()
      return axiosData
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListEvent
