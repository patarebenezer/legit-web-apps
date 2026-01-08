import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsTicket } from 'src/types'

type IProps = {
  eventId: string
}

const useAddTicket = (props: IProps) => {
  const { eventId } = props

  const data = useMutation(async (payload: IPropsTicket) => {
    return await services.ticketOnRequestAddTicket(payload, eventId)
  })
  return data
}

export default useAddTicket
