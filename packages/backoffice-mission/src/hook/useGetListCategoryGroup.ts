import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCategoryGroup = (props: any) => {
  const { openModal } = props
  const data = useQuery(
    ['category-group-dropdown'],
    async () => {
      const { data: axiosData } = await services.missionOnrequestListCategoryGroup()
      return axiosData
    },
    {
      enabled: openModal
    }
  )
  return data
}

export default useGetListCategoryGroup
