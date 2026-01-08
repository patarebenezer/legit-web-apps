import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsUpdate } from '../types'

type IProps = {
  brandId: string
}

const usePutBrand = (props: IProps) => {
  const { brandId } = props

  const data = useMutation(async (payload: IParamsUpdate) => {
    return await services.putUpdateBrand(brandId, payload)
  })
  return data
}

export default usePutBrand
