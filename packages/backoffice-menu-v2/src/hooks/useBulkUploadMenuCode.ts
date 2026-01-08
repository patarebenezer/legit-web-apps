import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IUploadImageByMenuCode } from '../types'

const useBulkUploadMenuCode = () => {
  const data = useMutation(async (payload: IUploadImageByMenuCode) => {
    return await services.onRequestBulkUploadImageByMenuCode(payload)
  })
  return data
}

export default useBulkUploadMenuCode
