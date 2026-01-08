import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'

const useUpdateVendor = () => {
  const data = useMutation(async (payload: any) => {
    return await services.updateVendor(payload)
  })
  return data
}

export default useUpdateVendor
