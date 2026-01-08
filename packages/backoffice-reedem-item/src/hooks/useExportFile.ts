import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsExportFile } from 'src/types'

type IProps = {
  reedemId?: string
}

const useExportFile = (props: IProps) => {
  const data = useMutation(async (payload: IPropsExportFile) => {
    return props.reedemId
      ? await services.reedemOnrequestExportListHistory(props.reedemId, payload)
      : await services.reedemOnrequestExportListReedem(payload)
  })
  return data
}

export default useExportFile
