import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useUploadBulk = () => {
  const data = useMutation(async (payload: { file: string }) => {
    return await services.uploadBulk(payload)
  })
  return data
}

export default useUploadBulk
