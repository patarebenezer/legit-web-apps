import { useQuery } from '@tanstack/react-query'
import * as services from '../services'
import { GetListCampaignParams } from 'src/types'

const useGetListCampaign = (props: GetListCampaignParams) => {
  const data = useQuery(
    ['reedem-list-table-data', props],
    async () => {
      const { data: axiosData } = await services.getListCampaign(props)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListCampaign
