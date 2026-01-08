import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'

const useUpdateMoqItemQty = () => {
  const data = useMutation(async (payload: any) => {
    return await services.updateMoqItemQty(payload)
  })
  return data
}

export default useUpdateMoqItemQty
