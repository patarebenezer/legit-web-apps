import { useMutation } from '@tanstack/react-query'
import { IPayloadDeleteCart } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */

const useDeleteCart = () => {
  const data = useMutation(['post-delete-cart'], (payload: IPayloadDeleteCart) => {
    return services.postDeleteCart(payload)
  })
  return data
}

export default useDeleteCart
