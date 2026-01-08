import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  search: string
}

const useGetListStockLocation = (props: IProps) => {
  const { search } = props

  const data = useQuery(
    ['dropdown-list-stock-location-dashboard', search ? search : 'empty'],
    async () => await services.getListStockLocation(props)
  )

  return data
}

export default useGetListStockLocation
