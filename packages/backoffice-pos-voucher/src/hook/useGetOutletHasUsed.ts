import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetOutletHasUsed = (props: { eventId: string }) => {
  const { eventId } = props

  return useQuery(
    ['outlet-has-used', eventId],
    async () => {
      return await services.posVoucherOnRequestGetOutletHasUsed({ eventId })
    },
    {
      refetchOnWindowFocus: false,
      enabled: Boolean(eventId)
    }
  )
}

export default useGetOutletHasUsed
