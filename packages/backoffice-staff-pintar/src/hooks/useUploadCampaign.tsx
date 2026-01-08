import { useMutation } from '@tanstack/react-query'
import * as services from '../services/index'

const useUploadCampaign = () => {
  const data = useMutation(async (payload: any) => {
    return await services.uploadDocTask(payload)
  })
  return data
}

export default useUploadCampaign
