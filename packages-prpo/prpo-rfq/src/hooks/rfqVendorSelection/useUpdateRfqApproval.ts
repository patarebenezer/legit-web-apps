import { useMutation } from '@tanstack/react-query'
import { updateRfqApproval } from 'src/types'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service'

const useUpdateRfqApproval = () => {
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const data = useMutation(async (payload: updateRfqApproval) => {
    return await services.updateRfqApproval(payload, userData.user_whse.default_site_code)
  })
  return data
}

export default useUpdateRfqApproval
