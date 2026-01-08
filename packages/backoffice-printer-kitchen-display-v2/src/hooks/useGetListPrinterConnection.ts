import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListPrinterConnection = () => {
  const data = useQuery(
    ['list-printer-connection'],
    () => {
      return services.onRequestListPrinterConnection()
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListPrinterConnection
