import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetMenuPriceList = () => {
  const data = useMutation(async (payload: any) => {
    const params = {
      pageSize: payload.pageSize || 10,
      pageIndex: payload.pageIndex || 0,
      id: payload?.id || ''
    }
    return await services.onRequestMenuPricelist(params)
  })
  return data
}

export default useGetMenuPriceList
