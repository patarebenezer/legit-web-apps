import { useMutation } from '@tanstack/react-query'
import { IPayloadGetDetailCartItem } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useGetDetailCartItem = () => {
  const data: any = useMutation(['get-detail-cart-item'], (props: IPayloadGetDetailCartItem) => {
    return services.getDetailCartItem(props)
  })

  return data
}

export default useGetDetailCartItem
