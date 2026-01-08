import * as services from 'src/service'
import { useMutation } from '@tanstack/react-query'

import type { TParamsTransferInSaveTemp } from 'src/types'

const useSaveTemp = () => {
  const data = useMutation(async (payload: TParamsTransferInSaveTemp) => {
    const response = await services.transferInOnRequestSaveTemp(payload)
    if (response?.status !== 200) return Promise.reject('Error while temporary saving transfer in')
    return response.data
  })
  return data
}

export default useSaveTemp
