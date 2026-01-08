import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsPOSVoucher } from '../types'

const useAddPOSVoucher = () => {
  const data = useMutation(async (payload: IPropsPOSVoucher) => {
    return await services.posVoucherOnRequestAdd(payload)
  })
  return data
}

export default useAddPOSVoucher
