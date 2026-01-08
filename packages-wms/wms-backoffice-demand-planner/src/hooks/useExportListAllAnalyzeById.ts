import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IPropsExportListAllAnalyzeById } from 'src/types'

const useExportListAllAnalyzeById = () => {
  const data = useMutation(async (params: IPropsExportListAllAnalyzeById) => {
    const response = await services.demandPlannerOnRequestExportListAllAnalyzeById(params)
    if (![200, 201].includes(response?.status)) {
      return Promise.reject('An error occurred while exporting all analyze')
    }
    return response.data
  })
  return data
}

export default useExportListAllAnalyzeById
