import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListPrinterMode = () => {
  const data = useQuery(
    ['list-printer-mode'],
    () => {
      return services.onRequestListPrinterMode()
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListPrinterMode
