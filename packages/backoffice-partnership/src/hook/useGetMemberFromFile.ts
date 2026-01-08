import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  globalFilter: string
  pagination: PaginationState
  urlId: any
}

const useGetMemberFromFile = (props: IProps) => {
  const { globalFilter, pagination, urlId } = props

  return useQuery(
    ['get-member-file', globalFilter, pagination.pageIndex, pagination.pageSize, urlId],
    async () => {
      const filter = {
        ...(globalFilter ? { search: globalFilter } : {}),
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex
      }

      const { data } = await services.getListMemberFromUploadFile(urlId)
      return data
    },
    {
      enabled: urlId !== ''
    }
  )
}

export default useGetMemberFromFile
