import { useQuery } from '@tanstack/react-query'
import { IPropRequestListOutlet } from 'src/types'
import * as services from '../service/index'

const useGetListOutlet = () => {
  const payload: IPropRequestListOutlet = {
    pageSize: 100,
    pageIndex: 0,
    search: '',
    isActive: true
  }
  const data = useQuery(
    ['list-outlet'],
    () => {
      return services.onRequestListOutlet(payload)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListOutlet
