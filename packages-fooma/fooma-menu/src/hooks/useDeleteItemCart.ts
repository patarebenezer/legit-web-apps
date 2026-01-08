import { useMutation } from '@tanstack/react-query'
import { IPayloadDeleteItemCart } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useDeleteItemCart = () => {
  const data = useMutation(['delete-item-cart'], (payload: IPayloadDeleteItemCart) => {
    return services.cartDeleteCartItem(payload)
  })
  return data
}
export default useDeleteItemCart
