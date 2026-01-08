import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropRegisterProductInvent } from 'src/types'

const useRegisterProductInventory = () => {
  const data = useMutation(async (payload: IPropRegisterProductInvent) => {
    return await services.registerProductInventory(payload)
  })

  return data
}

export default useRegisterProductInventory
