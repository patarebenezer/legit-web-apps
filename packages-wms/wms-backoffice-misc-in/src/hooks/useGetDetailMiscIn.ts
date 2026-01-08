import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetailMiscInResponse } from 'src/types'

interface IProps {
  miscInId: string
}

const useGetDetailMiscIn = (props: IProps) => {
  const { miscInId } = props

  const data = useQuery<IApiDetailMiscInResponse>(
    ['misc-in-detail', miscInId], // format brand-table-data it namaModule-table-listData
    async () => {
      const { data: axiosData } = await services.miscInOnRequestDetail(miscInId)
      return axiosData
    },
    {
      enabled: Boolean(miscInId),
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailMiscIn
