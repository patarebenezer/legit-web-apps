import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListAllRole = () => {
  const data = useQuery(
    ['user-role-list'],
    () => {
      return services.onGetListAllRole()
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListAllRole
