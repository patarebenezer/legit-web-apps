import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'

const useCreateVendor = () => {
  const data = useMutation(async (payload: any) => {
    return await services.createVendor(payload)
  })
  return data
}

export default useCreateVendor
