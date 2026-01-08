import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddEvent } from '../types'

const useAddEvent = () => {
  const data = useMutation(async (payload: IPropsAddEvent) => {
    return await services.eventOnRequestAddEvent(payload)
  })
  return data
}

export default useAddEvent
