import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  generateGroups?: any
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, generateGroups } = props

  const data = useQuery(
    [
      'customer-list-generate-table-data',
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
      generateGroups
    ],
    async () => {
      const filter = {
        ...(generateGroups?.ageFrom !== null ? { ageFrom: generateGroups?.ageFrom } : {}),
        ...(generateGroups?.ageTo !== null ? { ageTo: generateGroups?.ageTo } : {}),
        ...(generateGroups?.brandIds
          ? generateGroups?.brandIds.length !== 0
            ? { brandIds: generateGroups?.brandIds }
            : {}
          : {}),
        ...(generateGroups?.categoryIds
          ? generateGroups?.categoryIds.length !== 0
            ? { categoryIds: generateGroups?.categoryIds }
            : {}
          : {}),
        ...(generateGroups?.categoryOutletIds
          ? generateGroups?.categoryOutletIds.length !== 0
            ? { categoryOutletIds: generateGroups?.categoryOutletIds }
            : {}
          : {}),
        ...(generateGroups?.frequencyFrom !== null ? { frequencyFrom: generateGroups?.frequencyFrom } : {}),
        ...(generateGroups?.frequencyTo !== null ? { frequencyTo: generateGroups?.frequencyTo } : {}),
        ...(generateGroups?.gender !== null ? { gender: generateGroups?.gender } : {}),
        ...(generateGroups?.startDate !== null ? { startDate: generateGroups?.startDate } : {}),
        ...(generateGroups?.endDate !== null ? { endDate: generateGroups?.endDate } : {}),
        ...(generateGroups?.preferenceIds
          ? generateGroups?.preferenceIds.length !== 0
            ? { preferenceIds: generateGroups?.preferenceIds }
            : {}
          : {}),
        ...(generateGroups?.spendingFrom !== null ? { spendingFrom: generateGroups?.spendingFrom } : {}),
        ...(generateGroups?.spendingTo !== null ? { spendingTo: generateGroups?.spendingTo } : {}),
        ...(generateGroups?.statusVoucher !== null ? { statusVoucher: generateGroups?.statusVoucher } : {}),
        ...(generateGroups?.voucherCode !== null ? { voucherCode: generateGroups?.voucherCode } : {}),
        ...(generateGroups?.voucherId !== null ? { voucherId: generateGroups?.voucherId } : {}),
        ...(generateGroups?.startLastTransaction !== null
          ? { startLastTransaction: generateGroups?.startLastTransaction + ' 00:00:00' }
          : {}),
        ...(generateGroups?.endLastTransaction !== null
          ? { endLastTransaction: generateGroups?.endLastTransaction + ' 00:00:00' }
          : {}),
        search: globalFilter,
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex
      }

      const { data: axiosData } = await services.OnrequestGenerateCustomerList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
