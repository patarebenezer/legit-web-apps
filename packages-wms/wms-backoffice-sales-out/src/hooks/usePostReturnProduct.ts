import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsReturnProduct } from '../types'

const usePostReturnProduct = () => {
  const data = useMutation(async (payload: IParamsReturnProduct) => {
    return await services.postReturnProduct(payload)
  })
  return data
}

export default usePostReturnProduct
