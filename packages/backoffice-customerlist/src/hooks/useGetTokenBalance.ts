import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  id: string
  eventId: string
}

const useGetTokenBalance = (props: IProps) => {
  const { id, eventId } = props

  return useQuery(
    ['token-balance', id, eventId],
    async () => {
      const { data } = await services.customerListOnrequestGetTokenBalance(id, { eventId })
      return data
    },
    {
      enabled: Boolean(eventId)
    }
  )
}

export default useGetTokenBalance
