import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  menuTemplateId: string
}
const useGetListMenuCategory = (props: IProps) => {
  const data = useQuery(
    ['list-menucategory-by-menutemplate'],
    () => {
      const filter = {
        id: props.menuTemplateId
      }
      return services.menuTemplateListMenuCategory(filter)
    },
    {
      enabled: false,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListMenuCategory
