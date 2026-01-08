import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsDeleteEvent } from '../types'

const useDeleteEvent = () => {
  const data = useMutation(async (payload: IPropsDeleteEvent) => {
    return await services.eventOnRequestDeleteEvent(payload)
  })
  return data
}

export default useDeleteEvent
