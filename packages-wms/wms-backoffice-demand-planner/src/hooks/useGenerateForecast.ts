import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiGenerateForecastResponse, IPropsGenerateForecast } from 'src/types'

const useGenerateForecast = () => {
  const data = useMutation<IApiGenerateForecastResponse, unknown, IPropsGenerateForecast>(async params => {
    const response = await services.demandPlannerOnRequestGenerateForecast(params)
    if (![200, 201].includes(response?.status)) {
      return Promise.reject('An error occurred when generating forecast')
    }
    return response.data
  })
  return data
}

export default useGenerateForecast
