import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IPropsChangeAnalyzeStatus } from 'src/types'

const useChangeAnalyzeStatus = () => {
  const data = useMutation(async (params: IPropsChangeAnalyzeStatus) => {
    return await services.demandPlannerOnRequestChangeAnalyzeStatus(params)
  })
  return data
}

export default useChangeAnalyzeStatus
