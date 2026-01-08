import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsExportFile } from 'src/types'

type IProps = {
  voucherId?: string
}

const useExportReportNotification = (props: IProps) => {
  const data = useMutation(async (payload: IPropsExportFile) => {
    return props.voucherId && (await services.voucherOnrequestExportReportNotification(props.voucherId, payload))
  })
  return data
}

export default useExportReportNotification
