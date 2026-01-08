import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetailTransferPicklistResponse } from 'src/types'

type IProps = {
  transferRequestId: string
}

const useGetDetailTransferPicklist = (props: IProps) => {
  const { transferRequestId } = props
  const data = useQuery<IApiDetailTransferPicklistResponse>(
    ['transferPicklist-detail', transferRequestId], // format brand-table-data it namaModule-table-listData
    async () => {
      return await services.transferPicklistOnrequestDetail(transferRequestId)
    },
    {
      keepPreviousData: true
    }
  )
  return data
}

export default useGetDetailTransferPicklist
