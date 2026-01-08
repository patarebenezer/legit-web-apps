import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetTracking = (props: { cartId: any }) => {
  const { cartId } = props

  const data = useQuery(
    ['delivery-tracking', cartId],
    async () => {
      return await services.deliveryOnrequestGetList({ cartId })
    },
    {
      enabled: cartId !== undefined || cartId !== '-99'
    }
  )
  return data
}

export default useGetTracking
