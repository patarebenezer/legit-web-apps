import { useMutation } from '@tanstack/react-query'
import { FormAddVendorPrice } from 'src/types'
import * as services from '../../service'

const useAddVendor = () => {
  const data = useMutation(async (payload: FormAddVendorPrice) => {
    return await services.addVendor(payload)
  })
  return data
}

export default useAddVendor
