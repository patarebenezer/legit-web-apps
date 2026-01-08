import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsExportFile } from 'src/types'

const useExportFileHistoryPresale = (props: { presaleProgramId: string }) => {
  const { presaleProgramId } = props
  const data = useMutation(async (payload: IPropsExportFile) => {
    return await services.tokenOnrequestExportListHistoryPresale(presaleProgramId, payload)
  })
  return data
}

export default useExportFileHistoryPresale
