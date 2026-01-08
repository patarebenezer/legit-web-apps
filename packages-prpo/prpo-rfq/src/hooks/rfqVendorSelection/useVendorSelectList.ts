import { useMutation } from '@tanstack/react-query'
import { FormVendorSelectList } from 'src/types'
import * as services from '../../service'

const useVendorSelectList = () => {
  const data = useMutation(async (payload: FormVendorSelectList) => {
    return await services.vendorSelectList(payload)
  })
  return data
}

export default useVendorSelectList
