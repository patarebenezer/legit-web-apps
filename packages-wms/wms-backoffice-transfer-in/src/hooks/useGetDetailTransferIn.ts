/* Third Party Imports */
import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { TApiDetailTransferInResponse } from 'src/types'

type IProps = {
  transferOutId: string
}

const useGetDetailTransferIn = (props: IProps) => {
  const { transferOutId } = props

  const data = useQuery<TApiDetailTransferInResponse>(
    ['transfer-in-detail', transferOutId], // format brand-table-data it namaModule-table-listData
    async () => {
      const { data: axiosData } = await services.transferInOnRequestGetDetail(transferOutId)
      return axiosData
    },
    {
      enabled: Boolean(transferOutId),
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailTransferIn
