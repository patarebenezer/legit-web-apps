import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsUpdate } from '../types'

type IProps = {
  managementCenterId: string
}

const usePutSubmit = (props: IProps) => {
  const { managementCenterId } = props

  const data = useMutation(async (payload: IParamsUpdate) => {
    return await services.putUpdateManagement(managementCenterId, payload)
  })
  return data
}

export default usePutSubmit
