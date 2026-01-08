import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiGenerateForecastResponse, IPropsGenerateForecast } from 'src/types'

const useGetGenerateForecastDraft = () => {
  const data = useMutation<IApiGenerateForecastResponse, unknown, IPropsGenerateForecast>(async params => {
    const response = await services.demandPlannerOnRequestGenerateForecastDraft(params)
    if (![200, 201].includes(response?.status)) {
      return Promise.reject('An error occurred when generating forecast draft')
    }
    return response.data
  })
  return data
}

export default useGetGenerateForecastDraft
