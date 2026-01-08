import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'
import orderBy from 'lodash/orderBy'

import type { IApiGetListOutletResponse } from 'src/types'

const useGetListOutlet = () => {
  const data = useQuery<IApiGetListOutletResponse>(
    ['demand-planner-outlet-list'], // format brand-table-data it namaModule-table-listData
    async () => {
      const response = await services.demandPlannerOnRequestGetListOutlet()
      if (![200, 201].includes(response?.status)) {
        return Promise.reject('An error occurred while fetching outlets')
      }
      return {
        data: orderBy(response.data.data, [o => o.toLowerCase()])
      }
    },
    {
      cacheTime: 0
    }
  )
  return data
}

export default useGetListOutlet
