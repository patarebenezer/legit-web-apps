import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsPutUpdateQty } from '../types'

const usePutUpdateQtyInventory = () => {
  const data = useMutation(async (payload: IParamsPutUpdateQty) => {
    return await services.putUpdateQtyInventory(payload)
  })
  return data
}

export default usePutUpdateQtyInventory
