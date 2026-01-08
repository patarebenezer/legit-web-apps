import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddTransferRequest } from '../types'

type IProps = {
  transferRequestId: string
}

const useUpdateTransferRequest = (props: IProps) => {
  const { transferRequestId } = props

  const data = useMutation(async (payload: IPropsAddTransferRequest) => {
    return await services.transferRequestOnrequestUpdate(payload, transferRequestId)
  })
  return data
}

export default useUpdateTransferRequest
