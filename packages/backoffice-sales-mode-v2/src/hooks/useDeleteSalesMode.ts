import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsDeleteSalesMode } from '../types'

const useDeleteVariant = () => {
  const data = useMutation(async (payload: IPropsDeleteSalesMode) => {
    return await services.salesModeOnrequestDelete(payload)
  })
  return data
}

export default useDeleteVariant
