import { useQuery } from '@tanstack/react-query'
import * as services from '../services/index'
import type { ColumnFiltersState, PaginationState } from '@tanstack/react-table'
import { IRequestListQuestionnaire, IResponseListQuestionnaire } from 'src/types'
interface IProps {
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
}

const useGetListQuestionnaire = (props: IProps) => {
  const { columnFilters, pagination } = props

  const filterStatus = (value: string) => {
    if (value === 'ACTIVE') {
      return true
    } else if (value === 'INACTIVE') {
      return false
    }
  }

  const data = useQuery<IResponseListQuestionnaire>(
    ['list-questionnaire', columnFilters, pagination.pageIndex, pagination.pageSize],
    async () => {
      const filter: IRequestListQuestionnaire = {
        orderBy: 'created_at',
        sortBy: 'desc',
        pageSize: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        departmentId: columnFilters.find(column => column.id === 'departmentName')?.value as string,
        name: columnFilters.find(column => column.id === 'name')?.value as string,
        status: filterStatus(columnFilters.find(column => column.id === 'isActive')?.value as string),
        masterWarehouseName: columnFilters.find(column => column.id === 'masterWarehouseNames')?.value as string
      }

      const { data: axiosData } = await services.getListQuestionnaire(filter)
      return axiosData
    },

    { keepPreviousData: true }
  )
  return data
}

export default useGetListQuestionnaire
