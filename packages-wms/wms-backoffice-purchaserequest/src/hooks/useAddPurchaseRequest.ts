import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsRegisterPurchaseRequest } from '../types'

const useAddPurchaseRequest = () => {
  const data = useMutation(async (payload: IPropsRegisterPurchaseRequest) => {
    return await services.purchaseOnrequestAdd(payload)
  })
  return data
}

export default useAddPurchaseRequest
