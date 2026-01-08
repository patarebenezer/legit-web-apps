import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListGroupCategory = () => {
  const data = useQuery(['category-list-group-category'], () => {
    return services.categoryOnrequestGetListGroupCategory()
  })
  return data
}

export default useGetListGroupCategory
