import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiGetRawMaterialForecastResultResponse, IPropsGetListRawMaterialForecastResult } from 'src/types'

const useGetListDataRawMaterialForecastResult = (props?: IPropsGetListRawMaterialForecastResult | null) => {
  const data = useQuery<IApiGetRawMaterialForecastResultResponse>(
    ['demand-planner-forecast-result-list', props || {}], // format brand-table-data it namaModule-table-listData
    async () => {
      const response = await services.demandPlannerOnRequestGetRawMaterialForecastResult(
        props as IPropsGetListRawMaterialForecastResult
      )
      if (![200, 201].includes(response?.status)) {
        return Promise.reject('An error occurred while fetching raw material forecast result')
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

export default useGetListDataRawMaterialForecastResult
