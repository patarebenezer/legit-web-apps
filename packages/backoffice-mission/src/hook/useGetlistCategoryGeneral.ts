import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetlistCategoryGeneral = (groupCategories: any) => {
  const payload = {
    groupCategories
  }

  const data = useQuery(
    ['category-general-dropdown', groupCategories],
    async () => {
      const { data: axiosData } = await services.missionOnRequestListCategoryGeneral(payload)
      return axiosData
    },
    {
      enabled: Boolean(groupCategories.length)
    }
  )
  return data
}

export default useGetlistCategoryGeneral
