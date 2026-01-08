import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsPartnership } from '../types'
import { useAppSelector } from 'backoffice/src/hooks/useStore'

const useAddPartnership = () => {
  const dataAuth: any = useAppSelector(state => state.auth)
  const data = useMutation(async (payload: IPropsPartnership) => {
    const filter = {
      userId: dataAuth?.userData?.userId,
      token: dataAuth?.token?.access_token
    }
    return await services.partnershipOnRequestAdd(payload, filter)
  })
  return data
}

export default useAddPartnership
