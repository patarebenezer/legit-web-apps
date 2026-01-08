import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListMember } from '../types'
import { useAppSelector } from 'backoffice/src/hooks/useStore'

type IProps = {
  memberId: string
}
const useAddMember = (props: IProps) => {
  const { memberId } = props
  const dataAuth: any = useAppSelector(state => state.auth)
  const data = useMutation(async (payload: IListMember) => {
    const filter = {
      userId: dataAuth?.userData?.userId
    }
    return await services.partnershipOnRequestAddMember(payload, filter, memberId)
  })
  return data
}

export default useAddMember
