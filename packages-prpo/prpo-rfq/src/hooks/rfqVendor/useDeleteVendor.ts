import { useMutation } from '@tanstack/react-query'
import { deleteVendor } from 'src/types'
import * as services from '../../service'

const useDeleteVendor = () => {
  const data = useMutation(async (payload: deleteVendor) => {
    return await services.deleteVendor(payload)
  })
  return data
}

export default useDeleteVendor
