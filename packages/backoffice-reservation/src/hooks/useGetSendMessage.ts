import { useQuery } from '@tanstack/react-query'
import { IPropsMessage } from 'src/types'
import * as services from '../service/index'

const useGetSendMessage = (props: IPropsMessage) => {
  const { reservationId, customerId, messageType } = props
  const shouldFetchData = Boolean(reservationId) && Boolean(customerId) && Boolean(messageType)

  const data = useQuery(
    ['reservation-send-message', reservationId, customerId, messageType],
    async () => {
      return await services.reservationOnRequestSendMessage({ reservationId, customerId, messageType })
    },
    {
      enabled: shouldFetchData
    }
  )
  return data
}

export default useGetSendMessage
