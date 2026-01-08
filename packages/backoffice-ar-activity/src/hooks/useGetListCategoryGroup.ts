import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCategoryGroup = () => {
  const data = useQuery(['category-group-dropdown'], async () => {
    const { data: axiosData } = await services.arOnrequestListCategoryGroup()
    return axiosData
  })
  return data
}

export default useGetListCategoryGroup
