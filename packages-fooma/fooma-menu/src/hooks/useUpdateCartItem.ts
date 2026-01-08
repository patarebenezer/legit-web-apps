import { useMutation } from '@tanstack/react-query'
import { IPayloadUpdateDetailCartItem } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useUpdateCartItem = () => {
  const data = useMutation(['update-cart-item'], (payload: IPayloadUpdateDetailCartItem) => {
    return services.updateCartItem(payload)
  })
  return data
}
export default useUpdateCartItem
