/* Third Party Imports */
import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { TParamsGetProductList, IApiProductListTransferInResponse } from 'src/types'

const useGetProductListTransferIn = (params: TParamsGetProductList) => {
  const { transferOutId } = params

  const data = useQuery<IApiProductListTransferInResponse>(
    ['transfer-in-product-list', params], // format brand-table-data it namaModule-table-listData
    async () => {
      const { data: axiosData } = await services.transferInOnRequestGetProductList(params)
      return axiosData
    },
    {
      enabled: Boolean(transferOutId),
      cacheTime: 0
    }
  )
  return data
}

export default useGetProductListTransferIn
