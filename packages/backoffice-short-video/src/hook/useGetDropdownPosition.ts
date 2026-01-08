import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDropdownPosition = () => {
  const data = useQuery(
    ['short-video-dropdown-position'],
    async () => {
      return services.shortVideoOnrequestGetDropdownPosition()
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetDropdownPosition
