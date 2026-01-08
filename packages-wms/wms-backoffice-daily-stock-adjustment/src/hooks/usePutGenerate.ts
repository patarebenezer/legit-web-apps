import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const usePutGenerate = () => {
  const data = useMutation(async (inventoryAdjustmentId: string) => {
    return await services.putGenerate(inventoryAdjustmentId)
  })
  return data
}

export default usePutGenerate
