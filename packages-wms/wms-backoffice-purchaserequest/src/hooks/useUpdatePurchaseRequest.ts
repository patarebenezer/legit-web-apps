import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsUpdatePurchaseRequest } from '../types'

type IProps = {
  purchaseRequestId: string
}

const useUpdatePurchaseRequest = (props: IProps) => {
  const { purchaseRequestId } = props

  const data = useMutation(async (payload: IPropsUpdatePurchaseRequest) => {
    return await services.purchaseOnrequestUpdate(payload, purchaseRequestId)
  })
  return data
}

export default useUpdatePurchaseRequest
