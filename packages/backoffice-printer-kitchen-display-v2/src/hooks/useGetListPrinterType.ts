import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListPrinterType = () => {
  const data = useQuery(
    ['list-printer-type'],
    () => {
      return services.onRequestListPrinterType()
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListPrinterType
