import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCharacters = () => {
  return useQuery(['characters-list'], async () => {
    const { data } = await services.arOnrequestGetListCharacters()
    return data
  })
}

export default useGetListCharacters
