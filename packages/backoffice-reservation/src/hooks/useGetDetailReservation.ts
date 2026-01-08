import { useQuery } from '@tanstack/react-query'
import { IPropsDetailReservation } from 'src/types'
import * as services from '../service/index'

const useGetDetailReservation = (props: IPropsDetailReservation) => {
  const { reservationId } = props

  const data = useQuery(
    ['reservation-detail', reservationId],
    async () => {
      return await services.reservationOnRequestDetailReservation({ reservationId })
    },
    {
      enabled: Boolean(reservationId)
    }
  )
  return data
}

export default useGetDetailReservation
