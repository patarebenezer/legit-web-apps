import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDetailLandingPage = (props: { eventId: string }) => {
  const { eventId } = props
  const data = useQuery(
    ['landing-page-detail', eventId],
    async () => {
      return await services.eventOnRequestDetailLandingPage({ eventId })
    },
    {
      enabled: Boolean(eventId)
    }
  )
  return data
}

export default useGetDetailLandingPage
