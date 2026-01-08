import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsReturnProduct } from '../types'

const useReturnProduct = () => {
  const data = useMutation(async (payload: IParamsReturnProduct) => {
    return await services.returnProduct(payload)
  })
  return data
}

export default useReturnProduct
