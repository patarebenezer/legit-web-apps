import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  menuTemplateId: string
}

const useGetListMenuCategorybyMenuTemplate = (props: IProps) => {
  const data = useQuery(
    ['list-menu-category-by-menu-template'],
    () => {
      return services.onRequestListMenuCategorybyMenuTemplate(props.menuTemplateId)
    },
    {
      refetchOnWindowFocus: false,
      enabled: false
    }
  )
  return data
}

export default useGetListMenuCategorybyMenuTemplate
