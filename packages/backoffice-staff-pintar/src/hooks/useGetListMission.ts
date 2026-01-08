import { useQuery } from '@tanstack/react-query'
import * as services from '../services/index'
import { IApiResponse } from '../types'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  globalFilter: string
  pagination: PaginationState
}

const useGetListMission = (props: IProps) => {
  const { globalFilter, pagination } = props

  const data = useQuery<IApiResponse>(
    ['mission-list-table', globalFilter, pagination?.pageIndex, pagination?.pageSize],
    async () => {
      const filter = {
        limit: pagination?.pageSize,
        orderBy: 'createdAt',
        pageIndex: pagination?.pageIndex,
        search: globalFilter,
        sortBy: 'desc'
      }

      const { data: axiosData } = await services.missionOnRequestListTable(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListMission
