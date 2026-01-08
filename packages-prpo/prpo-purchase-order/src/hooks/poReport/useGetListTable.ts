import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import { IApiResponsePoReport } from '../../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { useAppSelector } from 'prpo/src/hooks/useStore'

interface IProps {
  // uploadFrom: string
  // uploadTo: string
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  poDateFrom: any
  poDateTo: any
  dueDateFrom: any
  dueDateTo: any
  whseCode: any
  itemCode: any
  vendorCode: any
  reqNum: any
  poNum: any
  poLine: any
}

const useGetListTable = (props: IProps) => {
  const {
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    poDateFrom,
    poDateTo,
    dueDateFrom,
    dueDateTo,
    whseCode,
    itemCode,
    vendorCode,
    reqNum,
    poNum,
    poLine
  } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<IApiResponsePoReport>(
    [
      'poReport-list',
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
      poDateFrom,
      poDateTo,
      dueDateFrom,
      dueDateTo,
      whseCode,
      itemCode,
      vendorCode,
      reqNum,
      poNum,
      poLine
    ],
    async () => {
      const filter = {
        site_code: userData.user_whse.default_site_code,
        user_id: userData.user_id,
        user_name: userData.user_name,
        user_role: userData.user_role,
        po_date_from: poDateFrom,
        po_date_to: poDateTo,
        due_date_from: dueDateFrom,
        due_date_to: dueDateTo,
        whse_code: whseCode,
        item_code: itemCode,
        vendor_code: vendorCode,
        req_num_desc: reqNum,
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        po_num: poNum,
        po_line: poLine,
        PageNumber: pagination.pageIndex + 1
      }

      const { data: axiosData } = await services.poReportGetList(filter)

      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
