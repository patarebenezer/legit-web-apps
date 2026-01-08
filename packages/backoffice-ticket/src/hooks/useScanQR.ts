import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  eventId: string
}

const useScanQR = (props: IProps) => {
  const { eventId } = props

  const data = useMutation(async (payload: { qrString: string }) => {
    return await services.eventOnScanQr(payload, eventId)
  })
  return data
}

export default useScanQR
