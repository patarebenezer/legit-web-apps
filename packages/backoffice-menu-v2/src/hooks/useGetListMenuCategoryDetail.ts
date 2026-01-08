import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListMenuCategoryDetail = (id: string) => {
  const payload = id
  const data = useQuery(
    ['list-menu-category-detail'],
    () => {
      return services.onRequestListMenuCategoryDetail(payload)
    },
    {
      refetchOnWindowFocus: false,
      enabled: false
    }
  )
  return data
}

export default useGetListMenuCategoryDetail
