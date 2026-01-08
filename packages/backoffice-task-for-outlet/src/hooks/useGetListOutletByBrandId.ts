import { useQuery } from '@tanstack/react-query'
import * as services from '../services'
import { GetListOutletParams } from 'src/types'

const useGetListOutletByBrandId = (payload: GetListOutletParams) => {
  const data = useQuery(
    ['list-outlet-by-brand', payload],
    () => {
      return services.getListOutletbyBrandId(payload)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListOutletByBrandId
