import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiProductResponse, IPropParamsItemList } from 'src/types'

const useGetListItem = (params: IPropParamsItemList) => {
  const { code, name } = params

  const data = useQuery<IApiProductResponse>(['dashboard-wms-list-item', code, name], async () => {
    const { data: axiosData } = await services.getItems(params)
    return axiosData
  })

  return data
}

export default useGetListItem
