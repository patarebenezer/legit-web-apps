import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { AxiosError } from 'axios'
import type { IApiScanDoNumberResponse, TParamsScanDoNumber } from 'src/types'

const useScanDoNumber = () => {
  const data = useMutation<IApiScanDoNumberResponse, AxiosError, TParamsScanDoNumber>(async params => {
    const response = await services.transferInOnRequestScanDoNumber(params)
    if (!response) return Promise.reject('Error While Scanning DO Number')

    return response.data
  })
  return data
}

export default useScanDoNumber
