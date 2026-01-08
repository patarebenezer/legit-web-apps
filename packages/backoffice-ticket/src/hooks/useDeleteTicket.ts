import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useDeleteTicket = () => {
  const data = useMutation(async (payload: { ticketId: string | undefined; eventId: string }) => {
    return await services.ticketOnRequestDeleteData(payload)
  })
  return data
}

export default useDeleteTicket
