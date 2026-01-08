import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IPropsExportListGrandTotalAnalyzeById } from 'src/types'

const useExportListGrandTotalAnalyzeById = () => {
  const data = useMutation(async (params: IPropsExportListGrandTotalAnalyzeById) => {
    const response = await services.demandPlannerOnRequestExportListGrandTotalAnalyzeById(params)
    if (![200, 201].includes(response?.status)) {
      return Promise.reject('An error occurred while exporting grand total analyze')
    }
    return response.data
  })
  return data
}

export default useExportListGrandTotalAnalyzeById
