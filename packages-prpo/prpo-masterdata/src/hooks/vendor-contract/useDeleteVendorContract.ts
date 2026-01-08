import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'

const useDeleteVendorContract = () => {
  const data = useMutation(async (payload: any) => {
    return await services.deleteVendorContract(payload)
  })
  return data
}

export default useDeleteVendorContract
