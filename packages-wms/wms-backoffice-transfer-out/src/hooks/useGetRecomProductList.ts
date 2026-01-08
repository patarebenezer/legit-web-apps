import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { IApiProductRecommendation, IPropsGetListRecommendedProduct } from 'src/types'

const useGetRecommendedProduct = (params: IPropsGetListRecommendedProduct) => {
  const data = useQuery<IApiProductRecommendation>(
    ['transfer-out-recommended-product', params],
    async () => {
      const { data: axiosData } = await services.getProductListOutletRecommendation(params)
      return axiosData
    },
    {
      enabled: !!params.masterProductId,
      cacheTime: 0
    }
  )

  return data
}

export default useGetRecommendedProduct
