import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsWithdraw } from '../types'

type IProps = {
  transferRequestId: string
}

const useWithdraw = (props: IProps) => {
  const { transferRequestId } = props

  const data = useMutation(async (payload: IPropsWithdraw) => {
    return await services.withdrawOnUpdate(payload, transferRequestId)
  })
  return data
}

export default useWithdraw
