import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { PaginationState } from '@tanstack/react-table'
import { IPropsGetListSalesMode } from '../types'

interface IProps {
  globalFilterSalesMode: string
  paginationSalesMode: PaginationState
  isActive: boolean | undefined
}

const useGetDataSalesMode = (props: IProps) => {
  const { globalFilterSalesMode, paginationSalesMode, isActive } = props
  const data = useQuery(
    [
      'dashboard-sales-mode-dropdown',
      globalFilterSalesMode,
      paginationSalesMode.pageIndex,
      paginationSalesMode.pageSize,
      isActive
    ],
    async () => {
      const filter: IPropsGetListSalesMode = {
        pageSize: paginationSalesMode.pageSize,
        pageIndex: paginationSalesMode.pageIndex,
        search: globalFilterSalesMode,
        isActive: isActive
      }
      return services.dashboardSalesRequestDataSalesMode(filter)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetDataSalesMode
