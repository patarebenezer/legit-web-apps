import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiInventoryQrResponse } from 'src/types'

type IProps = {
  transferReturnInventoryId: string
}

const useGetInventoryQr = (props: IProps) => {
  const { transferReturnInventoryId } = props

  const data = useQuery<IApiInventoryQrResponse>(
    ['return-in-print-detail', transferReturnInventoryId], // format brand-table-data it namaModule-table-listData
    async () => {
      const { data: axiosData } = await services.returnInOnRequestGetDetailInventoryPrint(transferReturnInventoryId)
      return axiosData
    },
    {
      enabled: Boolean(transferReturnInventoryId),
      cacheTime: 0
    }
  )
  return data
}

export default useGetInventoryQr
