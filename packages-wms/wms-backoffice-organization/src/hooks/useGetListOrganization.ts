import { useQuery } from '@tanstack/react-query'
import * as services from '../services/index'
import type { ColumnFiltersState, PaginationState } from '@tanstack/react-table'
import { IParamsListOrganization, IResponseListOrganization } from 'src/types'

interface IProps {
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
}

const useGetListOrganization = (props: IProps) => {
  const { columnFilters, pagination } = props

  const filterStatus = (value: string) => {
    if (value === 'ACTIVE') {
      return true
    } else if (value === 'INACTIVE') {
      return false
    }
  }

  const data = useQuery<IResponseListOrganization>(
    ['list-organization', columnFilters, pagination.pageIndex, pagination.pageSize],
    async () => {
      const filter: IParamsListOrganization = {
        pageSize: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        name: columnFilters.find(column => column.id === 'name')?.value as string,
        isActive: filterStatus(columnFilters.find(column => column.id === 'isActive')?.value as string),
        talentaId: columnFilters.find(column => column.id === 'talentaId')?.value as string
      }

      const { data: axiosData } = await services.getListOrganization(filter)
      return axiosData
    },

    { keepPreviousData: true }
  )
  return data
}

export default useGetListOrganization
