import { useQuery } from '@tanstack/react-query'
import * as services from '../../../service/index'
// import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { IApiResponseSyncPoLines } from 'src/types'

interface IProps {
  poNumDesc: string | undefined
  siteCode: string | undefined
}

const useGetListTable = (props: IProps) => {
  const { poNumDesc, siteCode } = props
  const data = useQuery<IApiResponseSyncPoLines>(
    ['syncpo-list-lines', poNumDesc, siteCode],
    async () => {
      const filter = {
        site_code: siteCode ?? '',
        po_num_desc: poNumDesc ?? ''
      }

      const { data: axiosData } = await services.poSyncListLine(filter)

      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
