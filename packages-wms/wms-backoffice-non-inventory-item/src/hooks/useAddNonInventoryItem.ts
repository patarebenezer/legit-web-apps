import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPayloadAddNonInventoryItem } from '../types'

const useAddNonInventoryItem = () => {
  const data = useMutation(async (payload: IPayloadAddNonInventoryItem) => {
    return await services.postAddNonInventoryItem(payload)
  })
  return data
}

export default useAddNonInventoryItem
