import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseListGenerateFc } from '../types'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  search: string
  pagination: PaginationState
}

const useGetListGenerateForecast = (props: IProps) => {
  const { pagination, search } = props

  const data = useQuery<IApiResponseListGenerateFc>(
    ['demand-planner-list-generate-fc', pagination.pageIndex, pagination.pageSize, search],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        search: search
      }

      const { data: axiosData } = await services.getListGenerateForecast(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListGenerateForecast
