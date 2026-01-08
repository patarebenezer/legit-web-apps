import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListAccess = () => {
  const data = useQuery(
    ['access-list-group'],
    () => {
      return services.onGetListAccess()
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListAccess
