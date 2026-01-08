import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  globalFilter: string
  pagination: PaginationState
  surveyId: string
}

const useGetListTableHistoryGeneral = (props: IProps) => {
  const { globalFilter, pagination, surveyId } = props

  const data = useQuery(
    ['general-list-table-history', globalFilter, pagination.pageIndex, pagination.pageSize],
    async () => {
      const filter = {
        limit: pagination.pageSize,
        orderBy: 'createdAt',
        pageIndex: pagination.pageIndex,
        search: globalFilter,
        sortBy: 'desc'
      }

      const { data: axiosData } = await services.GeneralOnRequestListTableHistory(filter, surveyId)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTableHistoryGeneral
