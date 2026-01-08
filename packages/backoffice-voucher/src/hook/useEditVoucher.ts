import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddVoucher } from '../types'

type IProps = {
  voucherID: string
}

const useEditVoucher = (props: IProps) => {
  const { voucherID } = props

  const data = useMutation(async (payload: IPropsAddVoucher) => {
    return await services.voucherOnrequestUpdate(payload, voucherID)
  })
  return data
}

export default useEditVoucher
