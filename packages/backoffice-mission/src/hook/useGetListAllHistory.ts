import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  globalFilter: string
  pagination: PaginationState
  userId: string | undefined
  missionId: string
}

const useGetAllHistory = (props: IProps) => {
  const { globalFilter, pagination, userId, missionId } = props

  const payload = {
    limit: pagination.pageSize,
    orderBy: 'createdAt',
    pageIndex: pagination.pageIndex,
    search: globalFilter,
    sortBy: 'desc'
  }

  return useQuery(
    ['all-history-list-table-data,', userId, missionId, globalFilter, pagination.pageIndex, pagination.pageSize],
    async () => {
      const { data } = await services.missionOnRequestListAllHistory(userId, missionId, payload)
      return data
    },
    {
      enabled: Boolean(userId)
    }
  )
}

export default useGetAllHistory
