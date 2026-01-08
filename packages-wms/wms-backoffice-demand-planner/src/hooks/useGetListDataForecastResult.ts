import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiGetMenuForecastResultResponse, IPropsGetListForecastResult } from 'src/types'

const useGetListDataForecastResult = (props?: IPropsGetListForecastResult | null) => {
  const data = useQuery<IApiGetMenuForecastResultResponse>(
    ['demand-planner-forecast-result-list', props || {}], // format brand-table-data it namaModule-table-listData
    async () => {
      const response = await services.demandPlannerOnRequestGetMenuForecastResult(props as IPropsGetListForecastResult)
      if (![200, 201].includes(response?.status)) {
        return Promise.reject('An error occurred while fetching forecast result')
      }
      return response.data
    },
    {
      retry: false,
      enabled: !!props?.startWeekDate && !!props.endWeekDate,
      cacheTime: 0
    }
  )
  return data
}

export default useGetListDataForecastResult
