import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { AxiosError } from 'axios'
import type { IApiInventoryQrResponse } from 'src/types'

const useGetTempInventoryQr = () => {
  const data = useMutation<IApiInventoryQrResponse, AxiosError, string>(async (transferInInventoryTempId: string) => {
    const response = await services.transferInOnRequestGetDetailTempInventoryPrint(transferInInventoryTempId)
    if (!response) return Promise.reject('Error while fetching QR Code')
    return response.data
  })

  return data
}

export default useGetTempInventoryQr
