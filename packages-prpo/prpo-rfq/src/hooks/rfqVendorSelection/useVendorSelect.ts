import { useMutation } from '@tanstack/react-query'
import { FormVendorSelect } from 'src/types'
import * as services from '../../service'

const useVendorSelect = () => {
  const data = useMutation(async (payload: FormVendorSelect) => {
    return await services.vendorSelect(payload)
  })
  return data
}

export default useVendorSelect
