import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsExportFileDetail } from 'src/types'

const useExportFileDetail = () => {
  const data = useMutation(async (payload: IPropsExportFileDetail) => {
    return await services.salesOnrequestExportFileDetail(payload)
  })
  return data
}

export default useExportFileDetail
