import { useQuery } from '@tanstack/react-query'
import { IPropsRecomendation } from 'src/types'
import * as services from '../service/index'

const useGetMessage = (props: IPropsRecomendation) => {
  const { reservationId, customerId } = props
  const shouldFetchData = Boolean(reservationId) && Boolean(customerId)

  const data = useQuery(
    ['reservation-message', reservationId, customerId],
    async () => {
      return await services.reservationOnRequestListMessage({ reservationId, customerId })
    },
    {
      enabled: shouldFetchData
    }
  )
  return data
}

export default useGetMessage
