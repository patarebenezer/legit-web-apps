import { useMutation } from '@tanstack/react-query'
import * as services from '../services/index'
import { IPayloadUpdateOrganization } from '../types'

const useUpdateOrganization = () => {
  const data = useMutation(async (payload: IPayloadUpdateOrganization) => {
    return await services.updateOrganization(payload?.id ?? '', { isActive: payload.isActive })
  })
  return data
}

export default useUpdateOrganization
