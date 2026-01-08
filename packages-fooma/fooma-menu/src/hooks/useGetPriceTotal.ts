import { useQuery } from '@tanstack/react-query'
import { IPayloadGetPriceTotal } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useGetPriceTotal = (props: IPayloadGetPriceTotal) => {
  const data: any = useQuery(
    ['get-price-total'],
    () => {
      return services.getPriceTotal(props)
    },
    { enabled: props.cartId !== '' }
  )

  return data
}

export default useGetPriceTotal
