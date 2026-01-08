import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddSalesMode } from '../types'

const useAddSalesMode = () => {
  const data = useMutation(async (payload: IPropsAddSalesMode) => {
    return await services.salesModeOnrequestAdd(payload)
  })
  return data
}

export default useAddSalesMode
