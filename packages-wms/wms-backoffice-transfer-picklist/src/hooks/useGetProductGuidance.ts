import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseGuidance } from 'src/types'

type IProps = {
  productId: number
}

const useGetProductGuidance = (props: IProps) => {
  const { productId } = props
  const data = useQuery<IApiResponseGuidance>(
    ['product-quidance-productlist', productId],
    async () => {
      return await services.getProductGuidance(productId)
    },
    {
      enabled: Boolean(productId),
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      retry: false
    }
  )
  return data
}

export default useGetProductGuidance
