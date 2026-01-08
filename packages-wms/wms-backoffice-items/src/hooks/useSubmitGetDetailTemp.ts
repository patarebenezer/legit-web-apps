import { useMutation, useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useSubmitGetDetailTemp = () => {
  const data = useMutation(async (payload: any) => {
    return await services.itemsTempGetDetail(payload)
  })
  return data
}

export default useSubmitGetDetailTemp
