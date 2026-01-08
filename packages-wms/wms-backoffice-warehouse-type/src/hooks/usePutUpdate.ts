import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsUpdate } from '../types'

type IProps = {
  warehousePersonaId: string
}

const usePutUpdate = (props: IProps) => {
  const { warehousePersonaId } = props

  const data = useMutation(async (payload: IParamsUpdate) => {
    return await services.putUpdateWarehousePersona(warehousePersonaId, payload)
  })
  return data
}

export default usePutUpdate
