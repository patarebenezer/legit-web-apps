import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsDeleteBrand } from '../types'

const useDeleteBrand = () => {
  const data = useMutation(async (payload: IPropsDeleteBrand) => {
    return await services.brandOnrequestDelete(payload)
  })
  return data
}

export default useDeleteBrand
