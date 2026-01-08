import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddTransferRequest } from '../types'

const useAddTransferRequest = () => {
  const data = useMutation(async (payload: IPropsAddTransferRequest) => {
    const response = await services.transferRequestOnrequestAdd(payload)
    if (![200, 201].includes(response?.status || 0)) {
      return Promise.reject('Error while adding transfer request')
    }
    return response
  })
  return data
}

export default useAddTransferRequest
