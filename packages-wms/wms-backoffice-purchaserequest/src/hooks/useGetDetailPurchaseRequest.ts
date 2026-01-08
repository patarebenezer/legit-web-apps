import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IAPIResponseDetail } from 'src/types'

type IProps = {
  purchaseRequestId: string
}

const useGetDetailPurchaseRequest = (props: IProps) => {
  const { purchaseRequestId } = props

  const data = useQuery<IAPIResponseDetail>(
    ['purchase-request-detail', purchaseRequestId],
    async () => {
      return await services.purchaseOnrequestDetail(purchaseRequestId)
    },
    {
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      retry: false
    }
  )
  return data
}

export default useGetDetailPurchaseRequest
