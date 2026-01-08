import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useDeleteItemWarehouse = () => {
  const data = useMutation(async (payload: string) => {
    return await services.itemWarehouseOnRequestDelete(payload)
  })
  return data
}

export default useDeleteItemWarehouse
