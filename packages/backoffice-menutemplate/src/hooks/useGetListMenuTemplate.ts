import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  brandId: number
}
const useGetListMenuTemplate = (props: IProps) => {
  const data = useQuery(
    ['menutemplate-list-menutemplate'],
    () => {
      const filter = {
        pageIndex: 0,
        pageSize: 500,
        brandId: props.brandId || 0,
        search: '',
        isActive: true
      }
      return services.onGetListMenuTemplate(filter)
    },
    {
      enabled: false,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListMenuTemplate
