import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsUpdateMasterMembership } from '../types'

type IProps = {
  id: string
}

const useUpdateMembership = (props: IProps) => {
  const { id } = props

  const data = useMutation(async (payload: IPropsUpdateMasterMembership) => {
    return await services.masterMembershipOnrequestUpdate(payload, id)
  })
  return data
}

export default useUpdateMembership
