import { useQuery } from '@tanstack/react-query'
import { IPayloadCartSummary } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useGetCartSummary = (props: IPayloadCartSummary) => {
  const data: any = useQuery(
    ['get-cart-summary'],
    () => {
      return services.getCartSummary(props)
    },
    { enabled: props.transID !== '' }
  )

  return data
}

export default useGetCartSummary
