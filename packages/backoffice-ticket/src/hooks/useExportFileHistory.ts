import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsExportFile } from 'src/types'

const useExportFileHistory = (props: { eventId: string }) => {
  const { eventId } = props
  const data = useMutation(async (payload: IPropsExportFile) => {
    return await services.ticketHistoryOnrequestExportList(eventId, payload)
  })
  return data
}

export default useExportFileHistory
