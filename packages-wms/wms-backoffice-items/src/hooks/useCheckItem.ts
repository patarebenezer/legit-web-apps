import { useMutation, useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useCheckItem = () => {
  const data = useMutation(async (payload: any) => {
    return await services.checkItem(payload)
  })
  return data
}

export default useCheckItem
