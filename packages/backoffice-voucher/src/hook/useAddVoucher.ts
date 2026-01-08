import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddVoucher } from '../types'

const useAddVoucher = () => {
  const data = useMutation(async (payload: IPropsAddVoucher) => {
    return await services.voucherOnrequestAdd(payload)
  })
  return data
}

export default useAddVoucher
