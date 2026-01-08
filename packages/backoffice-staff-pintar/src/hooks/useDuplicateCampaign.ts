import { useMutation } from '@tanstack/react-query'
import * as services from '../services'
import { DuplicateCampaignParams } from '../types'

const useDuplicateCampaign = () => {
  const data = useMutation(async (payload: DuplicateCampaignParams) => {
    return await services.duplicateCampaign(payload)
  })
  return data
}

export default useDuplicateCampaign
