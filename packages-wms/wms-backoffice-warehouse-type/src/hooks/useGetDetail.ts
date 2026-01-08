import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetaiWarehousePersonaResponse } from 'src/types'

type IProps = {
  warehousePersonaId: string
}

const useGetDetail = (props: IProps) => {
  const { warehousePersonaId } = props

  const data = useQuery<IApiDetaiWarehousePersonaResponse>(
    ['warehouse-persona-detail', warehousePersonaId],
    async () => {
      return await services.getDetailWarehousePersona(warehousePersonaId)
    },
    {
      enabled: warehousePersonaId !== '',
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetail
