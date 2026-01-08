import * as services from 'src/service'
import { useMutation } from '@tanstack/react-query'

import type { IApiRegisterTransferInResponse, TPropsAddTransferIn } from 'src/types'

const useRegisterTransferIn = () => {
  const data = useMutation<IApiRegisterTransferInResponse, unknown, TPropsAddTransferIn>(async payload => {
    const response = await services.transferInOnRequestAdd(payload)
    if (response?.status !== 200) return Promise.reject('Error While Registering Transfer In')
    return response.data
  })
  return data
}

export default useRegisterTransferIn
