import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCategoryOutlet = () => {
  const data = useQuery(['category-outlet-list'], () => {
    return services.customerGroupOnrequestListCategoryOutlet()
  })
  return data
}

export default useGetListCategoryOutlet
