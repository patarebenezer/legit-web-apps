import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useVideoUploader = () => {
  const data = useMutation(async (payload: any) => {
    return await services.videoUploader(payload)
  })
  return data
}

export default useVideoUploader
