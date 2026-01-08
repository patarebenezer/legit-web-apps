import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetWarehouseList = () => {
  const data = useQuery(['warehouse-list'], () => {
    return services.getWarehouseList()
  })
  return data
}

export default useGetWarehouseList
