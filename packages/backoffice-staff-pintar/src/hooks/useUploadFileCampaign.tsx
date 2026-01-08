import { useMutation } from '@tanstack/react-query'
import * as services from '../services/index'

const useUploadFileCampaign = () => {
  const data = useMutation(async (payload: any) => {
    return await services.uploadFileCampaign(payload)
  })
  return data
}

export default useUploadFileCampaign
