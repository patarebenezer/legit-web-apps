import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useDeleteEvent = () => {
  const data = useMutation(async (payload: { eventId: string | undefined }) => {
    return await services.eventOnRequestDeleteData(payload)
  })
  return data
}

export default useDeleteEvent
