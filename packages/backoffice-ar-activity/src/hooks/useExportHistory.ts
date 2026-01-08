import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'
import { IPropsExportFile } from 'src/types'

type IProps = {
  activityId: string
}

const useExportHistory = (props: IProps) => {
  const data = useMutation(async (payload: IPropsExportFile) => {
    return await services.arOnrequestExportListHistory(props.activityId, payload)
  })
  return data
}

export default useExportHistory
