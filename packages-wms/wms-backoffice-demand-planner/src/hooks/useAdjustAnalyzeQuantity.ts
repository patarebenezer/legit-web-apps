import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IPropsAdjustAnalyzeQuantity } from 'src/types'

const useAdjustAnalyzeQuantity = () => {
  const data = useMutation(async (params: IPropsAdjustAnalyzeQuantity) => {
    return await services.demandPlannerOnRequestAdjustAnalyzeQuantity(params)
  })
  return data
}

export default useAdjustAnalyzeQuantity
