import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'

const useCreateMoqItemQty = () => {
  const data = useMutation(async (payload: any) => {
    return await services.createMoqItemQty(payload)
  })
  return data
}

export default useCreateMoqItemQty
