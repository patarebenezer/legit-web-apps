import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useOnloadGetListOutlet = () => {
  const data = useQuery(
    ['posnotification-onload-getlist-outlet'],
    () => {
      const filter = {
        pageSize: 1000,
        pageIndex: 0,
        search: '',
        isActive: true
      }
      return services.onLoadGetListOutlet(filter)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useOnloadGetListOutlet
