import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IPropsGetListGeneratedForecast, IApiGetListGeneratedForecastResponse } from 'src/types'

const useGetListGeneratedForecast = (props: IPropsGetListGeneratedForecast) => {
  const data = useQuery<IApiGetListGeneratedForecastResponse>(
    ['demand-planner-generated-forecast-list', props], // format brand-table-data it namaModule-table-listData
    async () => {
      const response = await services.demandPlannerOnRequestGetListGeneratedForecast(props)
      if (![200, 201].includes(response?.status)) {
        return Promise.reject('An error occurred while fetching generated forecast')
      }
      return response.data
    },
    {
      keepPreviousData: true
    }
  )
  return data
}

export default useGetListGeneratedForecast
