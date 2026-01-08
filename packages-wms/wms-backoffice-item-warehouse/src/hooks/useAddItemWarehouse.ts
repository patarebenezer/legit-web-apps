import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddItemWarehouse } from '../types'

const useAddProductCode = () => {
  const data = useMutation(async (payload: IPropsAddItemWarehouse) => {
    return await services.itemWarehouseOnRequestAdd(payload)
  })
  return data
}

export default useAddProductCode
