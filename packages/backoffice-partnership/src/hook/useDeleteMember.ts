import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { useAppSelector } from 'backoffice/src/hooks/useStore'

const useDeleteMember = () => {
  const dataAuth: any = useAppSelector(state => state.auth)

  const data = useMutation(async (payload: { memberId: string | undefined }) => {
    const filter = {
      userId: dataAuth?.userData?.userId,
      token: dataAuth?.token?.access_token
    }
    return await services.partnershipOnrequesDeleteMember(payload, filter)
  })
  return data
}

export default useDeleteMember
