import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListTier = () => {
  const data = useQuery(
    ['NPS-tier-dropdown'],
    async () => {
      const filter = {
        limit: 100,
        orderBy: 'createdAt',
        pageIndex: 0,
        search: '',
        sortBy: 'asc'
      }

      const { data: axiosData } = await services.NPSOnrequestListTier(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTier
