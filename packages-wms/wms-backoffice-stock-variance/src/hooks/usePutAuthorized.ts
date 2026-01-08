import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const usePutAuthorized = () => {
  const data = useMutation(async (inventoryAdjustmentId: string) => {
    return await services.putAuthorized(inventoryAdjustmentId)
  })
  return data
}

export default usePutAuthorized
