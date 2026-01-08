import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'

const useCreateVendorContract = () => {
  const data = useMutation(async (payload: any) => {
    return await services.createVendorContract(payload)
  })
  return data
}

export default useCreateVendorContract
