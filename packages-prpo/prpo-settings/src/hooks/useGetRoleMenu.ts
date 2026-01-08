import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetRoleMenu = (role: string) => {
  const { data, refetch } = useQuery(
    ['all-data-disbursement', role],
    async () => {
      const { data: axiosData } = await services.getRoleMenu({ role: role })
      return axiosData.result
    },
    { refetchOnWindowFocus: false, enabled: false }
  )
  return { data, refetch }
}

export default useGetRoleMenu
