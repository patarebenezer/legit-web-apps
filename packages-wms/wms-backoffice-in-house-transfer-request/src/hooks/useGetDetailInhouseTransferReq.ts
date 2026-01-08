import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetailInHouseTransferResponse } from 'src/types'

type IProps = {
  inHouseTransferReqId: string
}

const useGetDetailInhouseTransferReq = (props: IProps) => {
  const { inHouseTransferReqId } = props

  const data = useQuery<IApiDetailInHouseTransferResponse>(
    ['inhouse-transfer-req-detail', inHouseTransferReqId],
    async () => {
      return await services.inhouseTransferOutOnrequestDetail(inHouseTransferReqId)
    },
    {
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      retry: false
    }
  )
  return data
}

export default useGetDetailInhouseTransferReq
