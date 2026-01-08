import { IPropsImportFileInject } from 'src/types'
import * as services from '../service/index'
import { useMutation } from '@tanstack/react-query'

const useImportInjectVoucher = () => {
  const data = useMutation(async (payload: IPropsImportFileInject) => {
    return await services.posVoucherOnRequestImportInjectVoucher(payload)
  })

  return data
}

export default useImportInjectVoucher
