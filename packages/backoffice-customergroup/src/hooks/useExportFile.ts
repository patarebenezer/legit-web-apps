import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  groupID: string
  isGenerate: boolean
}

const useExportFile = (props: IProps) => {
  const data = useMutation(async (payload: any) => {
    console.log(payload, 'ini payload')
    return props.groupID
      ? props.isGenerate
        ? await services.customerGroupExportDetail(props.groupID, payload)
        : await services.customerGroupExportGenerated(payload?.type, payload?.data)
      : await services.customerGroupExport(payload)
  })
  return data
}

export default useExportFile
