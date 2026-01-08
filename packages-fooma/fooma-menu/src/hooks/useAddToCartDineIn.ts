import { useMutation } from '@tanstack/react-query'
import { IPayloadPostAddToCardDineIn } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */

const useAddToCartDineIn = () => {
  const data = useMutation(['post-add-to-cart-dinein'], (payload: IPayloadPostAddToCardDineIn) => {
    return services.postAddToCartDineIn(payload)
  })
  return data
}

export default useAddToCartDineIn
