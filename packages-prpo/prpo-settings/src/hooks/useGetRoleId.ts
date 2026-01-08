import { useQuery } from '@tanstack/react-query'
import * as services from '../service'

const useGetRoleId = () => {
  const data: any = useQuery(['userRole-list-id'], () => {
    return services.getUserListRole()
  })
  return data
}

export default useGetRoleId
