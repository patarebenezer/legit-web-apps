import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetailTransferPicklistResponse } from 'src/types'

type IProps = {
  transferOutId: string
}

const useGetDetailTransferOut = (props: IProps) => {
  const { transferOutId } = props

  const data = useQuery<IApiDetailTransferPicklistResponse>(
    ['transferOut-detail', transferOutId], // format brand-table-data it namaModule-table-listData
    async () => {
      return await services.transferOutOnrequestDetail(transferOutId)
    },
    {
      keepPreviousData: true
    }
  )
  return data
}

export default useGetDetailTransferOut
