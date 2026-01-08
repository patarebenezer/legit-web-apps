import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsExportFile } from 'src/types'

type IProps = {
  missionID?: string
}

const useExportReportNotification = (props: IProps) => {
  const data = useMutation(async (payload: IPropsExportFile) => {
    return props.missionID && (await services.missionOnrequestExportReportNotification(props.missionID, payload))
  })
  return data
}

export default useExportReportNotification
