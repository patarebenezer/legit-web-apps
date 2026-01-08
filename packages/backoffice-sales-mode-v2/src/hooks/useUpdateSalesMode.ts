import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsUpdateSalesMode } from '../types'

const useUpdateSalesMode = () => {
  const data = useMutation(async (payload: IPropsUpdateSalesMode) => {
    return await services.salesModeOnrequestUpdate(payload)
  })
  return data
}

export default useUpdateSalesMode
