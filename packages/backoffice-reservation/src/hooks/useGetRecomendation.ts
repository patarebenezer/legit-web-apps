import { useQuery } from '@tanstack/react-query'
import { IPropsRecomendation } from 'src/types'
import * as services from '../service/index'

const useGetRecomendation = (props: IPropsRecomendation) => {
  const { reservationId, customerId } = props
  const shouldFetchData = Boolean(reservationId) && Boolean(customerId)

  const data = useQuery(
    ['reservation-recomendation', reservationId, customerId],
    async () => {
      return await services.reservationOnRequestRecomendation({ reservationId, customerId })
    },
    {
      enabled: shouldFetchData
    }
  )
  return data
}

export default useGetRecomendation
