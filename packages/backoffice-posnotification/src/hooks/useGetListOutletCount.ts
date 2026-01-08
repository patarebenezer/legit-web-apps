import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { ApiResponseOutletCount } from '../types'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  pagination: PaginationState
  payload: any
  enabled: boolean
}

const useGetListOutletCount = (props: IProps) => {
  const { pagination, payload, enabled } = props

  const data = useQuery<ApiResponseOutletCount>(
    ['posnotification-outlet-count-table-data', payload, pagination.pageIndex, pagination.pageSize],
    async () => {
      const filter = {
        pageSize: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        id: payload?.id || ''
      }
      const { data: axiosData } = await services.onGetListOutletCount(filter)
      return axiosData
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      enabled: enabled
    }
  )
  return data
}

export default useGetListOutletCount
