import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsEnumInventoryLevel } from 'src/types'

const useGetEnumInventoryLevel = () => {
  const data = useQuery(
    ['inventory-label'],
    async () => {
      const { data: axiosData } = await services.getEnumInventoryLevel()
      return axiosData as IPropsEnumInventoryLevel
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetEnumInventoryLevel
