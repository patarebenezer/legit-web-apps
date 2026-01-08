import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListPrinter = () => {
  const data = useQuery(
    ['list-printer'],
    () => {
      return services.onRequestListPrinter()
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListPrinter
