import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponse } from '../types'

const useGetListTier = () => {
  const data = useQuery<IApiResponse>(
    ['tier-dropdown'],
    async () => {
      const filter = {
        limit: 100,
        orderBy: 'createdAt',
        pageIndex: 0,
        search: '',
        sortBy: 'asc'
      }

      const { data: axiosData } = await services.voucherOnrequestListTier(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTier
