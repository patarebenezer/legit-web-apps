import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetOutletBySalesMode = () => {
  const data = useMutation(async (payload: any) => {
    return await services.onGetOutletBySalesMode(payload)
  })
  return data
}

export default useGetOutletBySalesMode
