import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsExportFile } from 'src/types'

type IProps = {
  missionID?: string
}

const useExportFile = (props: IProps) => {
  const data = useMutation(async (payload: IPropsExportFile) => {
    return props.missionID
      ? await services.missionOnrequestExportListHistory(props.missionID, payload)
      : await services.missionOnrequestExportListMission(payload)
  })
  return data
}

export default useExportFile
