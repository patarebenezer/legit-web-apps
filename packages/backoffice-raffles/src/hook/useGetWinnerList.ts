import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  globalFilterWinner: string
  paginationWinner: PaginationState
  rafflesId: string
}

const useGetWinnerList = (props: IProps) => {
  const { globalFilterWinner, paginationWinner, rafflesId } = props

  const data = useQuery(
    ['winner-list-table', globalFilterWinner, paginationWinner.pageIndex, paginationWinner.pageSize, rafflesId],
    async () => {
      const filter = {
        limit: paginationWinner.pageSize,
        orderBy: 'createdAt',
        pageIndex: paginationWinner.pageIndex,
        search: globalFilterWinner,
        sortBy: 'desc'
      }

      const { data: axiosData } = await services.rafflesOnRequestWinnerListTable(rafflesId, filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetWinnerList
