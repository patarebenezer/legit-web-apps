import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListRewards = () => {
  const data = useQuery(
    ['ar-characters-dropdown-rewards'],
    async () => {
      const { data: axiosData } = await services.ARCharactersOnrequestListRewards()
      return axiosData
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListRewards
