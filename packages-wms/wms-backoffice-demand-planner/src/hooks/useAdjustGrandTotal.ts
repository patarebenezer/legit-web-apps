import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IPropsAdjustGrandTotal } from 'src/types'

const useAdjustGrandTotal = () => {
  const data = useMutation(async (params: IPropsAdjustGrandTotal) => {
    const response = await services.demandPlannerOnRequestAdjustGrandTotal(params)
    if (![200, 201].includes(response?.status)) {
      return Promise.reject('An error occurred while adjusting grand total')
    }
    return response.data
  })
  return data
}

export default useAdjustGrandTotal
