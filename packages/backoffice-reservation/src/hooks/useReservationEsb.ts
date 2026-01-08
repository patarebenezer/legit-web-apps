import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsReservationEsb } from '../types'

const useReservationEsb = () => {
  const data = useMutation(async (payload: IPropsReservationEsb) => {
    return await services.reservationOnrequestEsb(payload)
  })
  return data
}

export default useReservationEsb
