import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiWarehousePersonaResponse } from '../types'

const useGetListWarehousePersona = (warehousePersonaName: string) => {
  const data = useQuery<IApiWarehousePersonaResponse>(
    ['warehouse-list-warehouse-persona', warehousePersonaName ? warehousePersonaName : 'empty'],
    async () => {
      const { data: axiosData } = await services.warehouseOnrequestGetListWarehousePersona(warehousePersonaName)
      return axiosData
    }
  )

  return data
}

export default useGetListWarehousePersona
