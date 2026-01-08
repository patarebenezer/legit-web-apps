import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { AxiosError } from 'axios'
import type { IApiScanJobOrderIdResponse } from 'src/types'

const useScanJobOrderId = () => {
  const data = useMutation<IApiScanJobOrderIdResponse, AxiosError, string>(async (jobOrderId: string) => {
    const response = await services.jobResultOnRequestScanJobOrderId(jobOrderId)
    if (!response) return Promise.reject('Error While Scanning Job Order Id')

    return response.data
  })
  return data
}

export default useScanJobOrderId
