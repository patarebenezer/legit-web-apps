import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetailTransferRequestResponse } from 'src/types'

type IProps = {
  transferRequestId: string
}

const useGetDetailTransferRequest = (props: IProps) => {
  const { transferRequestId } = props

  const data = useQuery<IApiDetailTransferRequestResponse>(
    ['transfer-request-detail', transferRequestId], // format brand-table-data it namaModule-table-listData
    async () => {
      const { data: axiosData } = await services.transferRequestOnrequestDetail(transferRequestId)
      return axiosData
    },
    {
      enabled: transferRequestId !== '-99',
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailTransferRequest
