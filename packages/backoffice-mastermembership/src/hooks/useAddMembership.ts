import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddMasterMembership } from '../types'

const useAddMembership = () => {
  const data = useMutation(async (payload: IPropsAddMasterMembership) => {
    return await services.masterMembershipOnrequestAdd(payload)
  })
  return data
}

export default useAddMembership
