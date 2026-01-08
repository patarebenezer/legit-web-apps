import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsUpdateUom } from '../types'

type IProps = {
  unitOfMeasureId: string
}

const useUpdateBrand = (props: IProps) => {
  const { unitOfMeasureId } = props

  const data = useMutation(async (payload: IPropsUpdateUom) => {
    return await services.uomOnrequestUpdate(payload, unitOfMeasureId)
  })
  return data
}

export default useUpdateBrand
