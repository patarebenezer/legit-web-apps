import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsLanding } from 'src/types'

type IProps = {
  eventId: string
}

const useAddLanding = (props: IProps) => {
  const { eventId } = props
  const data = useMutation(async (payload: IPropsLanding) => {
    return await services.eventOnRequestAddLandingPage(payload, eventId)
  })
  return data
}

export default useAddLanding
