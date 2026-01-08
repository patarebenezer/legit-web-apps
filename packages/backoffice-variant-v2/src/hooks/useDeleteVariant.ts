import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsDeleteVariant } from '../types'

const useDeleteVariant = () => {
  const data = useMutation(async (payload: IPropsDeleteVariant) => {
    return await services.variantOnrequestDelete(payload)
  })
  return data
}

export default useDeleteVariant
