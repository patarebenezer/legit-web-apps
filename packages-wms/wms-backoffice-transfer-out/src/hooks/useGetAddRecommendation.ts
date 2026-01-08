import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { TApiProductRecommendationAdd } from 'src/types'

type TProps = {
  productId: number
  transferRequestId: string
}

const useGetAddRecommendation = (params: TProps) => {
  const data = useQuery<TApiProductRecommendationAdd>(
    ['transfer-out-add-recommended-product', params],
    async () => {
      const { productId, transferRequestId } = params
      const { data: axiosData } = await services.getAddMoreRecommendation(transferRequestId, productId)
      return axiosData
    },
    {
      enabled: Boolean(params.productId) && Boolean(params.transferRequestId),
      cacheTime: 0
    }
  )

  return data
}

export default useGetAddRecommendation
