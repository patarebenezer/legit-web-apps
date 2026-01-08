import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsVoucherBundle } from '../types'

const useAddVoucherBundle = () => {
  const data = useMutation(async (payload: IPropsVoucherBundle) => {
    return await services.voucherBundleOnRequestAdd(payload)
  })
  return data
}

export default useAddVoucherBundle
