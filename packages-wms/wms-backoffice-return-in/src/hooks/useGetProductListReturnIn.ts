import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { TApiProductListResponse } from 'src/types'

type IProps = {
  transferReturnId: string
}

const useGetProductListReturnIn = (props: IProps) => {
  const { transferReturnId } = props

  const data = useQuery<TApiProductListResponse>(
    ['return-in-product-list', props], // format brand-table-data it namaModule-table-listData
    async () => {
      const { data: axiosData } = await services.returnInOnRequestGetProductList(transferReturnId)
      return axiosData
    },
    {
      enabled: Boolean(transferReturnId),
      cacheTime: 0
    }
  )
  return data
}

export default useGetProductListReturnIn
