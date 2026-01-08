import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsEditEvent } from 'src/types'

const useUpdateEvent = () => {
  const data = useMutation(async (payload: IPropsEditEvent) => {
    return await services.eventOnRequestUpdateEvent(payload)
  })
  return data
}

export default useUpdateEvent
