import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiProductListResponse } from 'src/types'

type IProps = {
  transferOutId: string
}

const useGetProductListOrderDetails = (props: IProps) => {
  const { transferOutId } = props
  const data = useQuery<IApiProductListResponse>(
    ['transfer-out-productlist', transferOutId],
    async () => {
      return await services.getProductList(transferOutId)
    },
    {
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      retry: false
    }
  )
  return data
}

export default useGetProductListOrderDetails
