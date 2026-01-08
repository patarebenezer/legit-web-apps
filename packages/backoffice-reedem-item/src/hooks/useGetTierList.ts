import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponse } from '../types'

const useGetListTier = () => {
  const data = useQuery<IApiResponse>(
    ['tier-list'],
    async () => {
      const filter = {
        limit: 100,
        orderBy: 'level',
        pageIndex: 0,
        search: '',
        sortBy: 'asc'
      }

      const { data: axiosData } = await services.redeemItemOnrequestListTier(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTier
