import { useMutation } from '@tanstack/react-query'
import { IPayloadGetDetailCart } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useGetDetailCart = () => {
  const data: any = useMutation(['get-detail-cart'], (props: IPayloadGetDetailCart) => {
    return services.getDetailCart(props)
  })

  return data
}

export default useGetDetailCart
