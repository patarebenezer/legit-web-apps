import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetailInHouseTransferPickListResponse } from 'src/types'

type IProps = {
  transferInhouseRequestId: string
}

const useGetDetailInHouseTransferPickList = (props: IProps) => {
  const { transferInhouseRequestId } = props

  const data = useQuery<IApiDetailInHouseTransferPickListResponse>(
    ['inhouse-transfer-picklist', transferInhouseRequestId], // format brand-table-data it namaModule-table-listData
    async () => {
      const { data: axiosData } = await services.inHouseTransferPicklistOnRequestGetDetail(transferInhouseRequestId)
      return axiosData
    },
    {
      enabled: Boolean(transferInhouseRequestId),
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailInHouseTransferPickList
