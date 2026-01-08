import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiItemListResponse, IPropParamsItemList } from 'src/types'

const useGetListItem = (params: IPropParamsItemList) => {
  const data = useQuery<IApiItemListResponse>(['job-recapitulation-list-item', params], async () => {
    const { data: axiosData } = await services.jobRecapitulationOnRequestGetListItem(params)
    return axiosData
  })

  return data
}

export default useGetListItem
