import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsExportFile } from 'src/types'

const useExportFileHistoryPresaleVoucher = (props: { presaleProgramId: string }) => {
  const { presaleProgramId } = props
  const data = useMutation(async (payload: IPropsExportFile) => {
    return await services.tokenOnrequestExportListHistoryPresaleVoucher(presaleProgramId, payload)
  })
  return data
}

export default useExportFileHistoryPresaleVoucher
