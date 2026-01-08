import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseFcResultByBranch, TypeFilterMoal } from '../types'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  search: string
  pagination: PaginationState
  id: string
  brandList: TypeFilterMoal[]
  startWeekDate?: string
  endWeekDate?: string
}

const useGetListForecastResultByBranch = (props: IProps) => {
  const { pagination, search, id, brandList, startWeekDate, endWeekDate } = props

  const data = useQuery<IApiResponseFcResultByBranch>(
    [
      'demand-planner-list-result-fc-by-branch',
      pagination?.pageIndex,
      pagination?.pageSize,
      search,
      id,
      brandList,
      startWeekDate,
      endWeekDate
    ],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        search: search,
        id,
        brandList: brandList.filter(el => el.value).map(el => el.label),
        startWeekDate,
        endWeekDate
      }

      const { data: axiosData } = await services.getListForecastResultByBranch(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListForecastResultByBranch
