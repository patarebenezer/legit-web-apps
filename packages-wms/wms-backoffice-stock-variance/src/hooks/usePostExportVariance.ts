import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { TParamsCheckbox } from 'src/types'

const usePostExportVariance = () => {
  const data = useMutation(async (params: TParamsCheckbox) => {
    const response = await services.postDownloadStockVariance(params)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default usePostExportVariance
