import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPayloadAddSites } from '../types'

const useAddSite = () => {
  const data = useMutation(async (payload: IPayloadAddSites) => {
    return await services.postAddSite(payload)
  })
  return data
}

export default useAddSite
