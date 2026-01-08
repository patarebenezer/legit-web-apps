import { useMutation } from '@tanstack/react-query'
import { FormUpdatePrHeadLine } from 'src/types'
import * as services from '../../service'

const useUpdateVendor = () => {
  const data = useMutation(async (payload: FormUpdatePrHeadLine) => {
    return await services.updateVendor(payload)
  })
  return data
}

export default useUpdateVendor
