import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'

const useUploadDetailAttachment = () => {
  const data = useMutation(async (payload: any) => {
    return await services.uploadDetailAttachment(payload)
  })
  return data
}

export default useUploadDetailAttachment
