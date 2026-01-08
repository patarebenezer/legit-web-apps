import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  pagination: {
    pageSize: number
    pageIndex: number
  }
  searchFilter: string
}

interface IFilter {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: string
  search?: string
}

const useGetListUser = (props: IProps) => {
  const { pagination, searchFilter } = props

  const data = useQuery(
    [pagination.pageSize, pagination.pageIndex, searchFilter],
    async () => {
      const filter: IFilter = {
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        orderBy: 'createdAt',
        sortBy: 'desc'
      }

      if (searchFilter) {
        filter.search = searchFilter
      }

      const { data: axiosData } = await services.onGetListUser(filter)
      return axiosData
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListUser
