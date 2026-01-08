import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListBrand = () => {
  const data = useQuery(
    ['menutemplate-brand-dropdown'],
    () => {
      const filter = {
        group: '',
        status: 'active',
        search: '',
        limit: 100,
        page: 0
      }
      return services.menuTemplateListBrand(filter)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListBrand
