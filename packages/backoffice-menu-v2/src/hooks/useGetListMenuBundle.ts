import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListMenuBundle = () => {
  const payload = {
    pageSize: 500,
    pageIndex: 0,
    search: '',
    isActive: true,
    isBundle: false
  }
  const data = useQuery(
    ['list-menu-bundle'],
    () => {
      return services.menuOnrequestGetList(payload)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListMenuBundle
