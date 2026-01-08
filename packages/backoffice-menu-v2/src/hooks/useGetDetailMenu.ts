import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDetailMenu = (id: string) => {
  const payload = id
  const data = useQuery(
    ['detail-menu'],
    () => {
      return services.onRequestGetDetailMenu(payload)
    },
    {
      refetchOnWindowFocus: false,
      enabled: false
    }
  )
  return data
}

export default useGetDetailMenu
