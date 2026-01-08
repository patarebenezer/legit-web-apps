import { useQuery } from '@tanstack/react-query'
import * as services from '../../service'

const useGetRoleList = () => {
  const data: any = useQuery(['userRole-list'], () => {
    return services.roleGetList()
  })
  return data
}

export default useGetRoleList
