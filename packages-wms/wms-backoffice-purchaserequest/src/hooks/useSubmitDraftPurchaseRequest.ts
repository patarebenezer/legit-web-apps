import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsRegisterPurchaseRequest } from '../types'

const useSubmitDraftPurchaseRequest = () => {
  const data = useMutation(async (payload: IPropsRegisterPurchaseRequest) => {
    return await services.purchaseOnrequestDraft(payload)
  })
  return data
}

export default useSubmitDraftPurchaseRequest
