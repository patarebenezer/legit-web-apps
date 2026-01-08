import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'

const useUpdateVendorContract = () => {
  const data = useMutation(async (payload: any) => {
    return await services.updateVendorContract(payload)
  })
  return data
}

export default useUpdateVendorContract
