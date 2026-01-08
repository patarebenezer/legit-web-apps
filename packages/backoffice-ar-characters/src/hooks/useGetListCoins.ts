import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCoins = () => {
  const data = useQuery(
    ['ar-characters-list-coins'],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        search: '',
        limit: 100,
        pageIndex: 0
      }

      const { data: axiosData } = await services.ARCharactersOnrequestListCoins(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListCoins
