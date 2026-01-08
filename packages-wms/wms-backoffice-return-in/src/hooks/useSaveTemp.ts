/* Third Party Imports */
import * as services from 'src/service'
import { useMutation } from '@tanstack/react-query'

/* Type Imports */
import type { TApiListTempSubmittedInventoryResponse, TParamsSaveTemp } from 'src/types'

const useSaveTemp = () => {
  const data = useMutation<TApiListTempSubmittedInventoryResponse, unknown, TParamsSaveTemp>(async payload => {
    const response = await services.returnInOnRequestSaveTemp(payload)
    if (![200, 201].includes(response?.status ?? 0)) return Promise.reject('Error while temporary saving return in')
    return response.data
  })
  return data
}

export default useSaveTemp
