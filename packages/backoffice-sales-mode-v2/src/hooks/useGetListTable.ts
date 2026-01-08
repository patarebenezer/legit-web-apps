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
    ['table-data', globalFilter, pagination.pageIndex, pagination.pageSize],
    async () => {
      const filter = {
        pageSize: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        search: globalFilter
      }

      const { data: axiosData } = await services.salesModeOnrequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
