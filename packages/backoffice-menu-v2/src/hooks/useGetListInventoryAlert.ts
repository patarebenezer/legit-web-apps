import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListInventoryAlert = () => {
  const data = useQuery(
    ['inventoy-alert'],
    () => {
      return services.onRequestListInventoryAlert()
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListInventoryAlert
