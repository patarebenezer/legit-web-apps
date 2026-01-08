import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetlistCategory = () => {
  const data = useQuery(
    ['category-general-dropdown'],
    async () => {
      const filter = {
        categoryId: null,
        categoryGeneral: '',
        status: '',
        search: ''
      }
      const { data: axiosData } = await services.coinsOnRequestListCategory(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetlistCategory
