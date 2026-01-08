import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiMiscInPrintResponse } from 'src/types'

interface IProps {
  miscInId: string
}

const useGetDetailPrintMiscIn = (props: IProps) => {
  const { miscInId } = props

  const data = useQuery<IApiMiscInPrintResponse>(
    ['misc-in-print-detail', miscInId], // format brand-table-data it namaModule-table-listData
    async () => {
      const { data: axiosData } = await services.miscInOnRequestDetailPrint(miscInId)
      return axiosData
    },
    {
      enabled: Boolean(miscInId),
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailPrintMiscIn
