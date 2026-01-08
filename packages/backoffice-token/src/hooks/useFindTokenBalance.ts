import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
interface IProps {
  userId: string
  eventId: string
}

const useFindTokenBalance = (props: IProps) => {
  const { userId, eventId } = props

  const data = useQuery(
    ['find-token-balance', userId, eventId],
    async () => await services.tokenOnrequestFindTokenBalance({ userId: userId, eventId: eventId }),
    {
      enabled: userId !== '',
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useFindTokenBalance
