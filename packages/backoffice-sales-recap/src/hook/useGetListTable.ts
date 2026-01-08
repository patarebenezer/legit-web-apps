import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { PaginationState } from '@tanstack/react-table'
import { IPropsListSalesRecap } from '../types'

interface IProps {
  globalFilter: string
  newDate: { startDate: string | null | undefined; endDate: string | null | undefined }
  pagination: PaginationState
  outletId: number[] | undefined
}

const useGetListTable = (props: IProps) => {
  const { globalFilter, newDate, pagination, outletId } = props

  const data = useQuery(
    [
      'sales-recap-list-table',
      globalFilter,
      newDate.startDate,
      newDate.endDate,
      pagination.pageSize,
      pagination.pageIndex,
      outletId
    ],
    async () => {
      if (!newDate.startDate || !newDate.endDate) {
        return
      }
      const filter: IPropsListSalesRecap = {
        search: globalFilter,
        startDate: newDate.startDate,
        endDate: newDate.endDate,
        pageSize: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        outletIds: outletId
      }

      return await services.salesOnrequestGetListSalesRecap(filter)
    },
    {
      refetchOnWindowFocus: false,
      keepPreviousData: true,
      enabled: !!newDate.startDate && !!newDate.endDate
    }
  )
  return data
}

export default useGetListTable
