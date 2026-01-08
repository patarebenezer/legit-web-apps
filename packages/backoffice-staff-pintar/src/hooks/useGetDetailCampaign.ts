import { useQuery } from '@tanstack/react-query'
import * as services from '../services'
import { isEmpty } from 'lodash'

const useGetDetailCampaign = (props: string) => {
  const data = useQuery(
    ['detail-campaign', props],
    () => {
      return services.getDetailCampaign(props)
    },
    {
      refetchOnWindowFocus: false,
      enabled: !isEmpty(props),
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailCampaign
