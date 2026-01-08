import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseFcResult, TypeFilterMoal } from '../types'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  search: string
  pagination: PaginationState
  id: string
  brandList: TypeFilterMoal[]
  startWeekDate?: string
  endWeekDate?: string
}

const useGetListForecastResult = (props: IProps) => {
  const data = useQuery<IApiResponseFcResult>(
    ['demand-planner-list-result-fc', props],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: props.pagination.pageSize,
        pageIndex: props.pagination.pageIndex,
        search: props.search,
        id: props.id,
        brandList: props.brandList.filter(el => el.value).map(el => el.label),
        startWeekDate: props.startWeekDate,
        endWeekDate: props.endWeekDate
      }

      const { data: axiosData } = await services.getListForecastResult(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListForecastResult
