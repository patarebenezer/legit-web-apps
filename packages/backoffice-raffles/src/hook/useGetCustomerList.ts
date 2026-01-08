import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  globalFilter: string
  pagination: PaginationState
  rafflesId: string
}

const useGetCustomerList = (props: IProps) => {
  const { globalFilter, pagination, rafflesId } = props

  const data = useQuery(
    ['customer-list-table', globalFilter, pagination.pageIndex, pagination.pageSize, rafflesId],
    async () => {
      const filter = {
        limit: pagination.pageSize,
        orderBy: 'createdAt',
        pageIndex: pagination.pageIndex,
        search: globalFilter,
        sortBy: 'desc'
      }

      const { data: axiosData } = await services.rafflesOnRequestCustomerListTable(rafflesId, filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetCustomerList
