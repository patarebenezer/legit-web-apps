import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddCustomerGroup } from '../types'

type IProps = {
  groupID: string
}

const useEditProgram = (props: IProps) => {
  const { groupID } = props

  const data = useMutation(async (payload: IPropsAddCustomerGroup) => {
    return await services.customerGroupOnrequestUpdate(payload, groupID)
  })
  return data
}

export default useEditProgram
