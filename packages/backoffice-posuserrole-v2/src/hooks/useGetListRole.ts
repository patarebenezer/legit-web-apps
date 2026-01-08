import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  pagination: {
    pageSize: number
    pageIndex: number
  }
  searchFilter: string
}

const useGetListRole = (props: IProps) => {
  const { pagination, searchFilter } = props

  const data = useQuery(
    [pagination.pageSize, pagination.pageIndex, searchFilter],
    async () => {
      const filter = {
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        search: searchFilter == '' ? null : searchFilter,
        orderBy: 'createdAt',
        sortBy: 'desc'
      }

      const { data: axiosData } = await services.onGetListRole(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListRole
