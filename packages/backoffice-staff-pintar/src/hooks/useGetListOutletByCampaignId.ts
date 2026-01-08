import { useQuery } from '@tanstack/react-query'
import * as services from '../services'
import { GetListOutletByCampaignParams } from 'src/types'
import { isEmpty } from 'lodash'

const useGetListOutletByCampaignId = (props: GetListOutletByCampaignParams) => {
  const data = useQuery(
    ['list-outlet-by-campaign', props],
    () => {
      return services.getListOutletByCampaignId(props)
    },
    {
      refetchOnWindowFocus: false,
      enabled: !isEmpty(props.campaignId)
    }
  )
  return data
}

export default useGetListOutletByCampaignId
