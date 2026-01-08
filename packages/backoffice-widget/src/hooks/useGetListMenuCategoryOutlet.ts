import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListMenuCategoryOutlet = () => {
  const data = useQuery(['widget-list-menu-category-outlet'], () => {
    return services.widgetOnrequestGetListMenuCategoryOutlet()
  })
  return data
}

export default useGetListMenuCategoryOutlet
