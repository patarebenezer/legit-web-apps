import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'
import type { PaginationState } from '@tanstack/react-table'

import type { AxiosError } from 'axios'
import type { TypeFilterMoal } from 'src/types'

interface IProps {
  search: string
  pagination: PaginationState
  id: string
  brandList: TypeFilterMoal[]
  startWeekDate?: string
  endWeekDate?: string
}

const useGetExportData = (props: IProps) => {
  const { pagination, search, id, brandList, startWeekDate, endWeekDate } = props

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

  const data = useMutation<Blob, AxiosError>(async () => {
    const response = await services.getDownloadForecastResult(filter)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useGetExportData
