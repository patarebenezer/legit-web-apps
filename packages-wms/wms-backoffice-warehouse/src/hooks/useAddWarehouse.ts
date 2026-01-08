import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddWarehouse } from '../types'

const useAddWarehouse = () => {
  const data = useMutation(async (payload: IPropsAddWarehouse) => {
    return await services.warehouseOnrequestAdd(payload)
  })
  return data
}

export default useAddWarehouse
