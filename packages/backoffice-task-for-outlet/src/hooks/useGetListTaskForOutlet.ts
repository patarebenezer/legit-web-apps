// import { useQuery, useQueryClient } from '@tanstack/react-query'
// import * as services from '../services'
// import { GetListTaskForOutletParams } from 'src/types'

// const useGetListTaskForOutlet = (props: GetListTaskForOutletParams) => {
//   const queryClient = useQueryClient()
//   const data = useQuery(
//     ['task-for-outlet', props],
//     () => {
//       return services.getListTaskForOutlet(props)
//     },
//     {
//       refetchOnWindowFocus: false,
//       keepPreviousData: true
//     }
//   )
//   const invalidateTaskForOutletQuery = () => {
//     queryClient.invalidateQueries(['task-for-outlet', props])
//   }

//   return { ...data, invalidateTaskForOutletQuery }
// }

// export default useGetListTaskForOutlet

import { useQuery } from '@tanstack/react-query'
import * as services from '../services'
import type { ColumnFiltersState, PaginationState } from '@tanstack/react-table'
import { toString, head } from 'lodash'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
}

const useGetListHistory = (props: IProps) => {
  const { globalFilter, pagination, columnFilters } = props

  return useQuery(
    ['task-for-outlet', globalFilter, pagination.pageIndex, pagination.pageSize, columnFilters],
    async () => {
      const filter = {
        ...(toString(head(columnFilters.filter(x => x.id === 'name'))?.value)
          ? { name: toString(head(columnFilters.filter(x => x.id === 'name'))?.value) }
          : {}),
        ...(toString(head(columnFilters.filter(x => x.id === 'status'))?.value)
          ? { status: toString(head(columnFilters.filter(x => x.id === 'status'))?.value) }
          : {}),
        ...(toString(head(columnFilters.filter(x => x.id === 'kpiType'))?.value)
          ? { kpiType: toString(head(columnFilters.filter(x => x.id === 'kpiType'))?.value) }
          : {}),
        ...(toString(head(columnFilters.filter(x => x.id === 'startAt'))?.value)
          ? { startAt: toString(head(columnFilters.filter(x => x.id === 'startAt'))?.value) }
          : {}),
        ...(toString(head(columnFilters.filter(x => x.id === 'endAt'))?.value)
          ? { endAt: toString(head(columnFilters.filter(x => x.id === 'endAt'))?.value) }
          : {}),
        pageSize: pagination.pageSize,
        orderBy: 'createdAt',
        pageIndex: pagination.pageIndex,
        ...(toString(head(columnFilters.filter(x => x.id === 'repeatType'))?.value)
          ? { repeatType: toString(head(columnFilters.filter(x => x.id === 'repeatType'))?.value) }
          : {}),
        ...(globalFilter ? { search: globalFilter } : {}),
        sortBy: 'desc'
      }

      const { data: axiosData } = await services.getListTaskForOutlet(filter)
      return axiosData
    },
    {
      keepPreviousData: true
    }
  )
}

export default useGetListHistory
