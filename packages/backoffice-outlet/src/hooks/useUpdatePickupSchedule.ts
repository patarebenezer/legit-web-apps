import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IFormInput } from '../types'

const useUpdatePickupSchedule = () => {
  const data = useMutation(async (payload: IFormInput) => {
    return await services.outletOnrequestUpdatePickupSchedule(payload)
  })
  return data
}

export default useUpdatePickupSchedule
