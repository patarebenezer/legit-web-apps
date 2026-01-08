import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'
import type { PaginationState } from '@tanstack/react-table'
interface IProps {
  globalFilter: string
  pagination: PaginationState
  activityId: string
}

const useGetListTable = (props: IProps) => {
  const { globalFilter, pagination, activityId } = props

  return useQuery(
    ['history-manual-trigger', globalFilter, pagination.pageIndex, pagination.pageSize, activityId],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        ...(globalFilter ? { search: globalFilter } : {})
      }

      const { data } = await services.arOnRequestListHistoryManualTrigger(activityId, filter)
      return data
    }
  )
}

export default useGetListTable
