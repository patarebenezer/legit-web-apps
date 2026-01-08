import { useMutation } from '@tanstack/react-query'
import * as services from '../../service/index'
import { useAppSelector } from 'prpo/src/hooks/useStore'

const UseUploadBulkPrLines = () => {
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const data = useMutation(async (payload: any) => {
    return await services.uploadBulkPR(payload, userData.user_whse.default_site_code)
  })
  return data
}

export default UseUploadBulkPrLines
