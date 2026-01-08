import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

type TParamsDetail = {
  brandId: string
}

const useGetDetailBrand = () => {
  const data = useMutation(async (payload: TParamsDetail) => {
    return await services.getDetailBrand(payload.brandId)
  })
  return data
}

export default useGetDetailBrand
