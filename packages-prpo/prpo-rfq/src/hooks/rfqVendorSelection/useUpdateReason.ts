import { useMutation } from '@tanstack/react-query'
// import { FormAddVendorPrice } from 'src/types'
import * as services from '../../service'

const useUpdateReason = () => {
  const data = useMutation(async (payload: any) => {
    return await services.rfqUpdateReason(payload)
  })
  return data
}

export default useUpdateReason
