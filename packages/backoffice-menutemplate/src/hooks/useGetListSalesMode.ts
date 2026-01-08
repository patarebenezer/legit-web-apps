import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListSalesMode = () => {
  const data = useQuery(
    ['menutemplate-sales-mode-dropdown'],
    () => {
      const filter = {
        pageSize: 100,
        pageIndex: 0,
        search: '',
        isActive: true
      }
      return services.menuTemplateListSalesMode(filter)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListSalesMode
