import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  menuTemplateId: string
}

const useGetListMenubyMenuTemplate = (props: IProps) => {
  const data = useQuery(
    ['list-menu-by-menu-template'],
    () => {
      return services.onRequestListMenubyMenuTemplate(props.menuTemplateId)
    },
    {
      refetchOnWindowFocus: false,
      enabled: false
    }
  )
  return data
}

export default useGetListMenubyMenuTemplate
