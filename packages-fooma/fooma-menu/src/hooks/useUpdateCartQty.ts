import { useMutation } from '@tanstack/react-query'
import { IPayloadUpdateCartQty } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useUpdateCartQty = () => {
  const data = useMutation(['update-cart-qty'], (payload: IPayloadUpdateCartQty) => {
    return services.cartUpdateCartQty(payload)
  })
  return data
}
export default useUpdateCartQty
