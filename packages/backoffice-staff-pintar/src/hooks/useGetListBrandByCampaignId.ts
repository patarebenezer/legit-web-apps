import { useQuery } from '@tanstack/react-query'
import * as services from '../services'
import { GetListBrandByCampaignParams } from 'src/types'
import { isEmpty } from 'lodash'

const useGetListBrandByCampaignId = (props: GetListBrandByCampaignParams) => {
  const data = useQuery(
    ['list-brand-by-campaign', props],
    () => {
      return services.getListBrandByCampaignId(props)
    },
    {
      refetchOnWindowFocus: false,
      enabled: !isEmpty(props.campaignId)
    }
  )
  return data
}

export default useGetListBrandByCampaignId
