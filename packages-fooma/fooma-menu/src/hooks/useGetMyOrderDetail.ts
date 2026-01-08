import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useGetMyOrderDetail = () => {
  return useMutation(['get-my-order-detail'], (cartId: string) => {
    return services.getMyOrderDetail(cartId)
  })
}

export default useGetMyOrderDetail
