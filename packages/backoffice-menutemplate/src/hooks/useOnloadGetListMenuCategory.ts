import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useOnloadGetListMenuCategory = () => {
  const data = useQuery(
    ['menutemplate-onload-getlist-menu-category'],
    () => {
      const filter = {
        pageSize: 1000,
        pageIndex: 0,
        search: '',
        isActive: true
      }
      return services.menuTemplateOnLoadMenuCategory(filter)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useOnloadGetListMenuCategory
