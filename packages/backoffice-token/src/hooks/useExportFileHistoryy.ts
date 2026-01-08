import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsExportFile } from 'src/types'

const useExportFileHistory = (props: { tokenId: string }) => {
  const { tokenId } = props
  const data = useMutation(async (payload: IPropsExportFile) => {
    return await services.tokenOnrequestExportListHistory(tokenId, payload)
  })
  return data
}

export default useExportFileHistory
