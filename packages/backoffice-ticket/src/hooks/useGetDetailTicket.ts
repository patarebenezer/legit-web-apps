import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDetailTicket = (props: { ticketId: string; eventId: string }) => {
  const { ticketId, eventId } = props
  const data = useQuery(
    ['ticket-detail', ticketId, eventId],
    async () => {
      return await services.ticketOnRequestDetailData({ ticketId, eventId })
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetDetailTicket
