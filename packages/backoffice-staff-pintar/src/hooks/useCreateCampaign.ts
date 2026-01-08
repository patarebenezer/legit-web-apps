import { useMutation } from '@tanstack/react-query'
import * as services from '../services'
import { CreateCampaignParams } from '../types'

const useCreateCampaign = () => {
  const data = useMutation(async (payload: CreateCampaignParams) => {
    return await services.createCampaign(payload)
  })
  return data
}

export default useCreateCampaign
