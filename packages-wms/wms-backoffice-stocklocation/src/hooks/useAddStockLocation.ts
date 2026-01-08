import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddStockLocation } from '../types'

const useAddStockLocation = () => {
  const data = useMutation(async (payload: IPropsAddStockLocation) => {
    return await services.stockLocationOnrequestAdd(payload)
  })
  return data
}

export default useAddStockLocation
