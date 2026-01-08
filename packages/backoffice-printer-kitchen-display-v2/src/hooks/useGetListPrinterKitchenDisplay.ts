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
    ['printer-kitchen-display-table-data', globalFilter, pagination.pageIndex, pagination.pageSize],
    async () => {
      const filter = {
        search: globalFilter,
        pageSize: pagination.pageSize,
        pageIndex: pagination.pageIndex
      }

      const { data: axiosData } = await services.onRequestListPrinterKitchenDisplay(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
