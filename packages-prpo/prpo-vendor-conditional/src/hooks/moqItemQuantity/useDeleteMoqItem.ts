import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'

const useDeleteMoqItemQty = () => {
  const data = useMutation(async (payload: any) => {
    return await services.deleteMoqItemQty(payload)
  })
  return data
}

export default useDeleteMoqItemQty
