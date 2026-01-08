import { useQuery } from '@tanstack/react-query'
import { IPayloadAllCart } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useGetAllCart = (props: IPayloadAllCart) => {
  const data: any = useQuery(
    ['get-all-cart'],
    () => {
      return services.getAllCart(props)
    },
    { enabled: props.transID !== '' }
  )

  return data
}

export default useGetAllCart
