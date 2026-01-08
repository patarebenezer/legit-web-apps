import { useMutation } from '@tanstack/react-query'
import { IUpdateWarehouse } from 'src/types'
import * as services from '../service/index'

const useUpdateWarehouse = () => {
  const data = useMutation(async (payload: IUpdateWarehouse) => {
    return await services.updateWarehouse(payload)
  })
  return data
}

export default useUpdateWarehouse
