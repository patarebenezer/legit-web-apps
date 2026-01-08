import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiProductListResponseOutlet } from 'src/types'

type IProps = {
  transferRequestId: string
}

const useGetProductListOutlet = (props: IProps) => {
  const { transferRequestId } = props
  const data = useQuery<IApiProductListResponseOutlet>(
    ['transfer-out-productlist-outlet', transferRequestId],
    async () => {
      return await services.getProductListOutlet(transferRequestId)
    },
    {
      enabled: Boolean(transferRequestId),
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      retry: false
    }
  )
  return data
}

export default useGetProductListOutlet
