import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useDocumentUploader = () => {
  const data = useMutation(async (payload: any) => {
    return await services.documentUploader(payload)
  })
  return data
}

export default useDocumentUploader
