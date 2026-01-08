import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListGroup = () => {
  const data = useQuery(
    ['brand-list-group'],
    () => {
      return services.onRequestListBrandGroup()
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListGroup
