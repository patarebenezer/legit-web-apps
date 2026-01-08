import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddTransferRequest } from '../types'

const useAddTransferRequestAsDraft = () => {
  const data = useMutation(async (payload: IPropsAddTransferRequest) => {
    const response = await services.transferRequestOnrequestAddAsDraft(payload)
    if (![200, 201].includes(response?.status || 0)) {
      return Promise.reject('Error while adding transfer request as draft')
    }
    return response
  })
  return data
}

export default useAddTransferRequestAsDraft
