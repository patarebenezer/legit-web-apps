import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListMenuCategory = () => {
  const payload = {
    pageSize: 500,
    pageIndex: 0,
    search: '',
    isActive: true
  }
  const data = useQuery(
    ['list-menu-category'],
    () => {
      return services.onRequestListMenuCategory(payload)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListMenuCategory
