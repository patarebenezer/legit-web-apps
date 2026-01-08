import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  pagination: {
    pageSize: number
    pageIndex: number
  }
  searchFilter: string
}

const useGetListPosNotification = (props: IProps) => {
  const { pagination, searchFilter } = props

  const data = useQuery(
    [pagination.pageSize, pagination.pageIndex, searchFilter],
    async () => {
      const filter = {
        pageSize: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        search: searchFilter
      }

      const { data: axiosData } = await services.onGetListPosNotification(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListPosNotification
