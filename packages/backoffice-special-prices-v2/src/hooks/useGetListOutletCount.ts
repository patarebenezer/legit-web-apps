import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  id: string
  pagination: {
    pageSize: number
    pageIndex: number
  }
}

const useGetListOutletCount = (props: IProps) => {
  const data = useQuery(
    ['list-outlet-count'],
    () => {
      return services.onRequestListOutletCount(props)
    },
    {
      refetchOnWindowFocus: false,
      enabled: false
    }
  )
  return data
}

export default useGetListOutletCount
