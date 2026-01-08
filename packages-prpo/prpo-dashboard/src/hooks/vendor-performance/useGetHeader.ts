import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  siteCode: string
  startDate: string
  endDate: string
}

const useGetHeader = (props: IProps) => {
  const { siteCode, startDate, endDate } = props

  const data = useQuery<any>(
    ['vendor-performance-header', siteCode, startDate, endDate],
    async () => {
      const filter = {
        site_code: siteCode,
        startdate: startDate,
        enddate: endDate
      }

      const { data: axiosData } =
        startDate !== '' && endDate !== '' ? await services.mdVendorPerformanceGetResult(filter) : { data: [] }
      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetHeader
