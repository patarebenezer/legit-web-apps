import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { PaginationState } from '@tanstack/react-table'
import { useAppSelector } from 'backoffice/src/hooks/useStore'

interface IProps {
  globalFilter: string
  pagination: PaginationState
  partnershipId: string
}

const useGetMemberFromPartnershipId = (props: IProps) => {
  const { globalFilter, pagination, partnershipId } = props
  const dataAuth: any = useAppSelector(state => state.auth)

  return useQuery(
    ['get-member-detail', globalFilter, pagination.pageIndex, pagination.pageSize, partnershipId],
    async () => {
      const filter = {
        ...(globalFilter ? { search: globalFilter } : {}),
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        orderBy: 'createdDatetime',
        sortBy: 'desc'
      }
      const filters = {
        userId: dataAuth?.userData?.userId
      }

      const { data } = await services.getListMemberFromPartnershipId(filter, partnershipId, filters)
      return data
    },
    {
      refetchOnWindowFocus: false
    }
  )
}

export default useGetMemberFromPartnershipId
