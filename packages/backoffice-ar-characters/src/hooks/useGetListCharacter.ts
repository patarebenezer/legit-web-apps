import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCharacter = () => {
  const data = useQuery(
    ['characters-dropdown'],
    async () => {
      const { data: axiosData } = await services.ARCharactersOnrequestListCharacter()
      return axiosData
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListCharacter
