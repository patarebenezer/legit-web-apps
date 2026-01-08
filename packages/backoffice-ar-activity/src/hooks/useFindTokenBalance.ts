import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
interface IProps {
  userId: any
  eventId: any
}

const useFindTokenBalance = (props: IProps) => {
  const { userId, eventId } = props
  console.log(userId, eventId)
  const data = useQuery(
    ['find-token-balance', userId, eventId],
    async () => await services.arOnrequestFindTokenBalance({ userId: userId, eventId: eventId }),
    {
      enabled: Boolean(userId) && Boolean(eventId)
    }
  )
  return data
}

export default useFindTokenBalance
