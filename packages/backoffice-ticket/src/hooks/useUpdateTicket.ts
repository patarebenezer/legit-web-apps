import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsTicket } from 'src/types'

type IProps = {
  eventId: string
  ticketId: string
}

const useUpdateReedem = (props: IProps) => {
  const { eventId, ticketId } = props

  const data = useMutation(async (payload: IPropsTicket) => {
    return await services.ticketOnRequestEditTicket(payload, eventId, ticketId)
  })
  return data
}

export default useUpdateReedem
