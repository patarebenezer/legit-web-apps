import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsExportFile } from 'src/types'

const useExportFile = () => {
  const data = useMutation(async (payload: IPropsExportFile) => {
    return await services.partnershipOnrequestExportListPartnership(payload)
  })
  return data
}

export default useExportFile
