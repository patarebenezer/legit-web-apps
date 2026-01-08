import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiGetListPromotionTypeResponse } from 'src/types'

const useGetListPromotionType = () => {
  const data = useQuery<IApiGetListPromotionTypeResponse>(
    ['demand-planner-promotion-type-list'], // format brand-table-data it namaModule-table-listData
    async () => {
      const response = await services.demandPlannerOnRequestGetListPromotionType()
      if (![200, 201].includes(response?.status)) {
        return Promise.reject('An Error Occurred While Fetching Promotion Types')
      }
      return response.data
    },
    {
      cacheTime: 0
    }
  )
  return data
}

export default useGetListPromotionType
