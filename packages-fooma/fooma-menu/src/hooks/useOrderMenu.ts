import { useMutation } from '@tanstack/react-query'
import { IPayloadOrderMenu } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */

const useOrderMenu = () => {
  const data = useMutation(['post-add-to-cart-dinein'], (payload: IPayloadOrderMenu) => {
    return services.orderMenu(payload)
  })
  return data
}

export default useOrderMenu
