import { useQuery } from '@tanstack/react-query'
import * as services from '../services/index'
import { IMasterWarehouseType, IRequestListWarehouse, IResponseListWarehouse } from 'src/types'
type Props = {
  setListWarehouse: (data: IMasterWarehouseType[]) => void
}
const useGetListWarehouse = (props: Props) => {
  const { setListWarehouse } = props
  const params: IRequestListWarehouse = {
    limit: 1000,
    pageIndex: 0,
    orderBy: 'master_warehouse_name',
    sortBy: 'asc',
    persona: 'outlet'
  }

  const data = useQuery<IResponseListWarehouse>(
    ['list-warehouse-outlet', params],
    async () => {
      const { data: axiosData } = await services.getListWarehouse(params)
      return axiosData
    },
    {
      onSuccess: data => {
        const mapingData: IMasterWarehouseType[] = data.data.map(e => ({
          masterWarehouseId: e.masterWarehouseId,
          masterWarehouseName: e.masterWarehouseName
        }))
        setListWarehouse(mapingData)
      }
    }
  )

  return data
}

export default useGetListWarehouse
