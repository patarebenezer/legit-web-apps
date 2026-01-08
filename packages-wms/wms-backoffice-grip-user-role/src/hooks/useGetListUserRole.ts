import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListUserRoleWms = () => {
  const data = useQuery(
    ['userwms-list-user-role'], // format brand-table-data it namaModule-table-listData
    async () => {
      return await services.userRoleOnRequestGetListUserRole()
    },
    { keepPreviousData: true }
  )

  return data
}

export default useGetListUserRoleWms
