import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useFileUpload = () => {
  const data = useMutation(async (payload: File) => {
    return await services.fileUploader(payload)
  })
  return data
}

export default useFileUpload
