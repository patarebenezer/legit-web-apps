import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListMenuTemplate = () => {
  const payload = {
    pageSize: 100,
    pageIndex: 0,
    search: '',
    isActive: true
  }
  const data = useQuery(
    ['list-menu-template'],
    () => {
      return services.onRequestListMenuTemplate(payload)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListMenuTemplate
