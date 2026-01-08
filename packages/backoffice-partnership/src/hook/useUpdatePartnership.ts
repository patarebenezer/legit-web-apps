import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsPartnership } from '../types'
import { useAppSelector } from 'backoffice/src/hooks/useStore'

type IProps = {
  partnershipId: string
}

const useUpdateRaffles = (props: IProps) => {
  const { partnershipId } = props
  const dataAuth: any = useAppSelector(state => state.auth)

  const data = useMutation(async (payload: IPropsPartnership) => {
    const filter = {
      userId: dataAuth?.userData?.userId,
      token: dataAuth?.token?.access_token
    }
    return await services.partnershipOnRequestUpdate(payload, partnershipId, filter)
  })
  return data
}

export default useUpdateRaffles
