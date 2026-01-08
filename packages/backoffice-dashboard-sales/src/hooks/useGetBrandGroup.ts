import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetBrandGroup = () => {
  const data = useQuery(
    ['list-brand-group'],
    async () => {
      return services.outletV2OnrequestBrandGroup()
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetBrandGroup
