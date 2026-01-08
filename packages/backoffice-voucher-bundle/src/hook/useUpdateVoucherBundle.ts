import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsVoucherBundle } from '../types'

type IProps = {
  voucherId: string
}

const useUpdateVoucherBundle = (props: IProps) => {
  const { voucherId } = props

  const data = useMutation(async (payload: IPropsVoucherBundle) => {
    return await services.voucherBundleOnRequestUpdate(payload, voucherId)
  })
  return data
}

export default useUpdateVoucherBundle
