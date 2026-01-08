import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsDeleteProduct } from '../types'

const useDeleteProduct = () => {
  const data = useMutation(async (payload: IPropsDeleteProduct) => {
    return await services.productOnrequestDelete(payload)
  })
  return data
}

export default useDeleteProduct
