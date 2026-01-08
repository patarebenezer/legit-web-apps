import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseStockLoc } from 'src/types'

interface IProps {
  search: string
  masterWarehouseId?: number | null
}

const useGetListStockLocation = (props: IProps) => {
  const { search, masterWarehouseId } = props

  const data = useQuery<IApiResponseStockLoc>(
    ['dropdown-list-stock-adjustment', search ? search : 'empty', masterWarehouseId],
    async () => await services.getListStockLocation(props)
  )

  return data
}

export default useGetListStockLocation
