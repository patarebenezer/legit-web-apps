import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsGetEvent } from '../types'
import type { PaginationState, ColumnFiltersState } from '@tanstack/react-table'
import { toString, head } from 'lodash'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
}

const useGetListEvent = (props: IProps) => {
  const { globalFilter, pagination, columnFilters } = props

  const data = useQuery(
    ['get-list-data-event', globalFilter, pagination.pageIndex, pagination.pageSize, columnFilters],
    async () => {
      const filter: IPropsGetEvent = {
        pageSize: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        search: globalFilter,
        status: toString(head(columnFilters.filter(x => x.id === 'isActive'))?.value) ?? ''
      }

      return await services.eventOnRequestListEvent(filter)
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListEvent
