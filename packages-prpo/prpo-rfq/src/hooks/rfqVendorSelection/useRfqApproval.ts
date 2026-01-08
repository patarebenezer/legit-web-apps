import { useMutation } from '@tanstack/react-query'
import { FormCreateRfqApproval } from 'src/types'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service'

const useVendorSelect = () => {
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const data = useMutation(async (payload: FormCreateRfqApproval) => {
    return await services.createRfqApproval(payload, userData.user_whse.default_site_code)
  })
  return data
}

export default useVendorSelect
