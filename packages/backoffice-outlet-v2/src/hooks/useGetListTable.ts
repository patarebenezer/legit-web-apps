import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponse, IPropsListOutlet } from '../types'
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
      const filter: IPropsListOutlet = {
        pageSize: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        search: globalFilter
      }

      const { data: axiosData } = await services.outletsV2OnrequestGetList(filter)
      return axiosData
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListTable
