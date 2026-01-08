import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsEvent } from 'src/types'

const useAddEvent = () => {
  const data = useMutation(async (payload: IPropsEvent) => {
    return await services.eventOnRequestAddEvent(payload)
  })
  return data
}

export default useAddEvent
