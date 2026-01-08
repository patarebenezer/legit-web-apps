import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsManualInject } from '../types'

const useManualInjectVoucher = () => {
  const data = useMutation(async (payload: IPropsManualInject) => {
    return await services.posVoucherManualInject(payload)
  })

  return data
}

export default useManualInjectVoucher
