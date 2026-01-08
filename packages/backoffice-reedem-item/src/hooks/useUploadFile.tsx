import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service/index'

const useUploadFile = () => {
  const data = useMutation(async (payload: any) => {
    return await services.uploadFile(payload)
  })
  return data
}

export default useUploadFile
