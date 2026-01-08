import { useMutation } from '@tanstack/react-query'
import * as services from '../services'
import { UpdateCampaignParams } from '../types'

const useUpdateCampaign = () => {
  const data = useMutation(async (payload: UpdateCampaignParams) => {
    return await services.updateCampaign(payload)
  })
  return data
}

export default useUpdateCampaign
