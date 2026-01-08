import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsPOSVoucher } from '../types'

type IProps = {
  id: string
}

const useUpdatePOSVoucher = (props: IProps) => {
  const { id } = props

  const data = useMutation(async (payload: IPropsPOSVoucher) => {
    return await services.posVoucherOnrequestUpdate(payload, id)
  })
  return data
}

export default useUpdatePOSVoucher
