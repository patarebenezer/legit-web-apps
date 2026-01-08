import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsEvent } from 'src/types'

type IProps = {
  eventId: string
}

const useUpdateEvent = (props: IProps) => {
  const { eventId } = props
  const data = useMutation(async (payload: IPropsEvent) => {
    return await services.eventOnRequestUpdate(payload, eventId)
  })
  return data
}

export default useUpdateEvent
