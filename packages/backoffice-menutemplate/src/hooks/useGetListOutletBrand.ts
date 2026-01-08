import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  brandId: number
  salesModeId: string
}
const useGetListOutletBrand = (props: IProps) => {
  const data = useQuery(
    ['menutemplate-list-outlet'],
    () => {
      return services.menuTemplateListOutletBrand(props)
    },
    {
      enabled: false,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListOutletBrand
