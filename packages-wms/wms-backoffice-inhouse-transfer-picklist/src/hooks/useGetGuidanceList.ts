import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiGuidanceResponse } from 'src/types'

type IProps = {
  productId: number
}

const useGetGuidanceList = (props: IProps) => {
  const { productId } = props

  const data = useQuery<IApiGuidanceResponse>(
    ['inhouse-transfer-picklist-guidance-list', productId], // format brand-table-data it namaModule-table-listData
    async () => {
      const { data: axiosData } = await services.inHouseTransferPicklistOnRequestGetGuidanceList(productId)
      return axiosData
    },
    {
      enabled: Boolean(productId),
      cacheTime: 0
    }
  )

  return data
}

export default useGetGuidanceList
