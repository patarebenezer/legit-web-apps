import { useQuery } from '@tanstack/react-query'
import * as services from '../../service'

const useWarehouseListItem = () => {
  const data: any = useQuery(['warehouse-list'], () => {
    return services.warehouseItemGetList()
  })
  return data
}

export default useWarehouseListItem
