import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDetailEvent = (props: { eventId: string }) => {
  const { eventId } = props
  const data = useQuery(
    ['event-detail', eventId],
    async () => {
      return await services.eventOnRequestDetailData({ eventId })
    },
    {
      enabled: Boolean(eventId)
    }
  )
  return data
}

export default useGetDetailEvent
