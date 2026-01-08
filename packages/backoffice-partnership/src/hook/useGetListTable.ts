import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponse } from '../types'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  globalFilter: string
  pagination: PaginationState
}

const useGetListTable = (props: IProps) => {
  const { globalFilter, pagination } = props

  const data = useQuery<IApiResponse>(
    ['partnership-list-table', globalFilter, pagination.pageIndex, pagination.pageSize],
    async () => {
      const filter = {
        limit: pagination.pageSize,
        orderBy: 'createdDatetime',
        pageIndex: pagination.pageIndex,
        search: globalFilter,
        sortBy: 'desc'
      }

      const { data: axiosData } = await services.partnershipOnRequestListTable(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
