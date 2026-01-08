import { useMutation } from '@tanstack/react-query'
import { FormAddVendorPrice } from 'src/types'
import * as services from '../../service'

const useUpdateVendor = () => {
  const data = useMutation(async (payload: FormAddVendorPrice) => {
    return await services.updateVendor(payload)
  })
  return data
}

export default useUpdateVendor
