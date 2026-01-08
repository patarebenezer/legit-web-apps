import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListGroupCategory = () => {
  const data = useQuery(['widget-category-list-group-category'], () => {
    return services.widgetOnrequestGetListGroupCategory()
  })
  return data
}

export default useGetListGroupCategory
