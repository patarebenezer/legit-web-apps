import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsUpdateStockMenuVariant } from '../types'

const useUpdateStockMenuVariant = () => {
  const data = useMutation(async (payload: IPropsUpdateStockMenuVariant) => {
    return await services.updateStockMenuVariant(payload)
  })
  return data
}

export default useUpdateStockMenuVariant
