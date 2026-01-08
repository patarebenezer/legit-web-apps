import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListStockLocation = (search: string) => {
  const data = useQuery(
    ['dropdown-list-stock-location-dashboard', search ? search : 'empty'],
    async () => await services.getListStockLocation(search)
  )
  return data
}

export default useGetListStockLocation
